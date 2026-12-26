#!/usr/bin/env bash
# Puts dist/ on the domain's own hosting over FTP with encryption (docs/deployment.md).
# Needs lftp, and FTP_HOST, FTP_USER, FTP_PASSWORD and FTP_FOLDER in the environment.
# It adds and replaces the website's files and never deletes anything on the hosting.
set -euo pipefail

: "${FTP_HOST:?Set FTP_HOST}" "${FTP_USER:?Set FTP_USER}" "${FTP_PASSWORD:?Set FTP_PASSWORD}" "${FTP_FOLDER:?Set FTP_FOLDER}"
dist="${DIST:-dist}"
mark='# Written by thaluwe-website.'
[[ -f "$dist/index.html" && -f "$dist/.htaccess" ]] || { echo "Run npm run build:domain first."; exit 1; }

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# The password goes through the environment, so it is in no command line and no log. A connection without encryption,
# or to a server whose certificate is not its own, is refused.
ftp() {
  LFTP_PASSWORD="$FTP_PASSWORD" lftp -c "
    set cmd:fail-exit true
    set net:max-retries 3
    set net:timeout 30
    set ftp:ssl-force true
    set ftp:ssl-protect-data true
    set ssl:verify-certificate true
    open --env-password -u '$FTP_USER' 'ftp://$FTP_HOST'
    cd '$FTP_FOLDER'
    $1"
}

# Rules somebody else put there (another site, or the hosting's own) are not ours to replace.
ftp "cls -1 -a > '$work/list'"
if grep -Eq '^(\./)?\.htaccess$' "$work/list"; then
  ftp "get .htaccess -o '$work/htaccess'"
  if ! grep -qF "$mark" "$work/htaccess"; then
    echo "The folder $FTP_FOLDER already has a .htaccess that this website did not write. Nothing was uploaded."
    echo "Look at it in the hosting panel. Rename it if it is not needed, then run this again."
    exit 1
  fi
fi

# Pictures and styles first, so no page is ever online before what it needs.
ftp "
  mirror -R --no-perms --overwrite '$dist/assets' assets
  put -O . '$dist/styles.css'
  mirror -R --no-perms --overwrite --exclude-glob staticwebapp.config.json '$dist' ."
echo "Uploaded to $FTP_FOLDER"
