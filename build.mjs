// Builds the site: every page in src/pages is put inside src/layout.html and written to dist/.
// No dependencies on purpose — the output is plain HTML and CSS with no script (STANDARDS.md).
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
export const site = JSON.parse(readFileSync(join(root, 'src/site.json'), 'utf8'))

/** Fills {{name}} from the values; an unknown name stops the build rather than reaching a visitor. */
export function fill(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`Nothing fills {{${key}}}`)
    return values[key]
  })
}

/** A page is a JSON header, a line of ---, then its HTML. */
export function readPage(name) {
  const source = readFileSync(join(root, 'src/pages', name), 'utf8')
  const cut = source.indexOf('\n---\n')
  if (cut < 0) throw new Error(`${name} has no header`)
  return { name, ...JSON.parse(source.slice(0, cut)), body: source.slice(cut + 5) }
}

export const readPages = () =>
  readdirSync(join(root, 'src/pages')).filter((name) => name.endsWith('.html')).sort().map(readPage)

/** The footer's legal links, for the pages this build holds; no empty list when there are none. */
const legalLinks = (pages) => {
  const links = pages.filter((page) => page.legal).map((page) => `<a href="${page.path}">${page.legal}</a>`)
  return links.length > 0 ? `<nav aria-label="Legal">${links.join('')}</nav>` : ''
}

export function render(page, layout, pages = [page]) {
  const values = { ...site }
  const draftNotice = page.draft
    ? '<p class="draft wrap">Draft for a legal check. This page is not in force yet.</p>'
    : ''
  return fill(layout, {
    ...values,
    title: page.title,
    description: page.description,
    canonical: site.origin + page.path,
    robots: page.draft || page.hidden ? '<meta name="robots" content="noindex">' : '',
    // The menu's links to parts of the home page work from every page.
    home: page.path === '/' ? '' : '/',
    legalLinks: legalLinks(pages),
    helpCurrent: page.path === '/help' ? ' aria-current="page"' : '',
    main: draftNotice + fill(page.body, values),
  })
}

/** The first line of the .htaccess this build writes. The upload replaces only a file that starts with it. */
export const HTACCESS_MARK = '# Written by thaluwe-website. Change it in build.mjs, not here.'

/**
 * The domain's own hosting runs Apache or LiteSpeed, which read .htaccess. It says the same as staticwebapp.config.json
 * says to Azure, and takes its headers from there, so the two hosts cannot drift apart.
 */
export function htaccess() {
  const { globalHeaders, routes } = JSON.parse(readFileSync(join(root, 'staticwebapp.config.json'), 'utf8'))
  const { 'Cache-Control': pageCache, ...headers } = globalHeaders
  const assetCache = routes.find((entry) => entry.route === '/assets/*').headers['Cache-Control']
  const host = new URL(site.origin).host
  return `${HTACCESS_MARK}
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddType font/woff2 .woff2
AddType image/webp .webp

<IfModule mod_rewrite.c>
RewriteEngine On
# The hosting proves the certificate through this folder, so it is left alone.
RewriteRule ^\\.well-known/ - [L]
# One address for every page: https, without www.
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L]
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L]
RewriteRule ^assets/?$ - [R=404,L]
# /help shows help.html
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^([a-z0-9-]+)$ $1.html [L]
</IfModule>

<IfModule mod_headers.c>
SetEnvIf Request_URI "^/assets/" ASSET
Header set Cache-Control "${pageCache}" env=!ASSET
Header set Cache-Control "${assetCache}" env=ASSET
${Object.entries(headers).map(([name, value]) => `Header always set ${name} "${value}"`).join('\n')}
</IfModule>
`
}

export function build({ release = false, apache = false, out = join(root, 'dist') } = {}) {
  // A release leaves drafts out, with the footer's links to them: a visitor never meets unapproved legal text.
  const pages = readPages().filter((page) => !(release && page.draft))
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true })
  cpSync(join(root, 'src/styles.css'), join(out, 'styles.css'))
  cpSync(join(root, 'staticwebapp.config.json'), join(out, 'staticwebapp.config.json'))
  const layout = readFileSync(join(root, 'src/layout.html'), 'utf8')
  for (const page of pages) writeFileSync(join(out, page.name), render(page, layout, pages))

  const listed = pages.filter((page) => !page.draft && !page.hidden)
  writeFileSync(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
      .map((page) => `  <url><loc>${site.origin}${page.path}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
  )
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`)
  if (apache) writeFileSync(join(out, '.htaccess'), htaccess())
  return pages
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const pages = build({ release: process.argv.includes('--release'), apache: process.argv.includes('--apache') })
    console.log(`Built ${pages.length} pages into dist/`)
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }
}
