# Putting the website online

The site runs on the Azure Static Web Apps Free plan, which has no monthly fee. Nothing goes online by itself: a
person runs a pipeline. The same pages can also go to the domain's own hosting (below).

## The pipeline, once

In Azure DevOps, create a pipeline from `azure-pipelines/deploy.yml` in this repository. It uses the
`thaluwe-azure-prod` connection and the `prod` environment, so it asks for the same approval as the other apps.

## Release

1. Run the pipeline. It tests, builds, creates the site if needed, uploads the pages and checks that they answer.
2. Open the address it prints (`https://….azurestaticapps.net`) on a phone and look at every page.

Pages marked `"draft": true` are left out of a release. To put the terms and the privacy notice online, have them checked,
fill in every `[TBC]`, remove the mark from both pages and release again.

## thaluwe.co.za, on the domain's own hosting

`azure-pipelines/deploy-domain.yml` uploads the same pages to the web hosting that comes with the domain, over encrypted
FTP. No web record of the domain changes. The Azure address stays as a place to look at a release first.

### Once

1. In the hosting panel, create an FTP account that can reach only the folder the website is served from (usually
   `public_html`).
2. Check that https://thaluwe.co.za opens without a warning. The pipeline stops if the certificate does not work.
3. In Azure DevOps, under **Pipelines > Library**, add a variable group `thaluwe-website`:

   | Name | Value |
   |:--|:--|
   | `FTP_HOST` | The FTP server. If the upload says the certificate does not match, use the server's own name from the panel, not `ftp.thaluwe.co.za` |
   | `FTP_USER` | The FTP account's name |
   | `FTP_PASSWORD` | Its password. Press the lock, so it is kept as a secret |
   | `FTP_FOLDER` | The folder as that account sees it: `/` for an account limited to the website folder, otherwise `public_html` |

4. Create a pipeline from `azure-pipelines/deploy-domain.yml`. On its first run, permit it to use the group.

### Each release

Run the pipeline and approve it. It tests, builds, uploads, then checks the live pages.

- It never deletes anything on the hosting. A page taken off the website must be deleted in the panel by hand.
- It stops before uploading if the folder holds a `.htaccess` that this website did not write.
- It refuses a server that offers no encryption, so the password never travels in the open.

`npm run build:domain` adds the `.htaccess`: https without `www`, addresses without `.html`, the page for a wrong
address, and the headers from `staticwebapp.config.json`. Change them there, once, for both hosts.

Leave the mail records (MX and TXT) and `admin`, `pos`, `api` and `identity` alone.

## After it is live

Set the terms and privacy versions and addresses in the API's sign-up settings (`Identity:SignUp`), so new shops accept
them. thaluwe-commerce-api's `infra/main.bicep` has no parameters for these yet.
