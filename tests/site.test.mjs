import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { build, htaccess, HTACCESS_MARK, readPages, render, site } from '../build.mjs'

const out = join(mkdtempSync(join(tmpdir(), 'thaluwe-website-')), 'dist')
const pages = build({ out })
const html = Object.fromEntries(pages.map((page) => [page.name, readFileSync(join(out, page.name), 'utf8')]))
const pageAt = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

function checkLinks(html, out) {
  for (const [name, text] of Object.entries(html)) {
    for (const [, target] of text.matchAll(/(?:href|src|srcset)="([^"]*)"/g)) {
      if (/^(https:|mailto:)/.test(target)) continue
      const [path, id] = target.split('#')
      if (path.startsWith('/assets/') || path === '/styles.css') {
        assert.ok(existsSync(join(out, path)), `${name}: ${target} is missing`)
        continue
      }
      const page = path === '' ? name : pageAt(path)
      assert.ok(html[page], `${name}: ${target} is not a page`)
      if (id) assert.ok(html[page].includes(`id="${id}"`), `${name}: ${target} has no such place`)
    }
  }
}

test('every link, picture and jump within the site leads somewhere', () => checkLinks(html, out))

test('a release holds no draft and no link to one', () => {
  const live = join(mkdtempSync(join(tmpdir(), 'thaluwe-release-')), 'dist')
  const released = build({ release: true, out: live })
  for (const page of readPages()) assert.equal(existsSync(join(live, page.name)), !page.draft, page.name)
  const text = Object.fromEntries(released.map((page) => [page.name, readFileSync(join(live, page.name), 'utf8')]))
  checkLinks(text, live)
  for (const [name, page] of Object.entries(text)) assert.doesNotMatch(page, /\[TBC|not in force yet/, name)
})

test('each page has one h1, its own title and a description that fits a search result', () => {
  assert.equal(new Set(pages.map((page) => page.title)).size, pages.length)
  for (const page of pages) {
    assert.equal(html[page.name].match(/<h1/g)?.length, 1, page.name)
    assert.ok(page.description.length <= 160, `${page.name}: ${page.description.length} characters`)
  }
})

test('every picture says what it shows and keeps its place while it loads', () => {
  for (const [name, text] of Object.entries(html)) {
    for (const [img] of text.matchAll(/<img[^>]*>/g)) {
      assert.match(img, /alt="[^"]+"/, `${name}: ${img}`)
      assert.match(img, /width="\d+" height="\d+"/, `${name}: ${img}`)
    }
  }
})

test('no page carries script or inline style, which the content security policy blocks', () => {
  for (const [name, text] of Object.entries(html)) assert.doesNotMatch(text, /<script|<style|\sstyle="|\son\w+="/, name)
})

test('only a draft may still hold a [TBC]', () => {
  for (const page of pages) if (!page.draft) assert.doesNotMatch(html[page.name], /\[[A-Z][A-Z :]*/, page.name)
})

test('a draft says so and stays out of search', () => {
  const layout = readFileSync(new URL('../src/layout.html', import.meta.url), 'utf8')
  const text = render({ path: '/x', title: 'x', description: 'x', body: 'x', draft: true }, layout)
  assert.match(text, /not in force yet/)
  assert.match(text, /noindex/)
})

test('the site map lists every finished page and nothing else', () => {
  const map = readFileSync(join(out, 'sitemap.xml'), 'utf8')
  for (const page of pages) {
    assert.equal(map.includes(`<loc>${site.origin}${page.path}</loc>`), !page.draft && !page.hidden, page.name)
  }
})

// Decided by the owner on 2026-12-23 (docs/pages.md), kept from slipping back in.
test('the site shows no phone number and never mentions WhatsApp or wholesale', () => {
  for (const [name, text] of Object.entries(html)) assert.doesNotMatch(text, /tel:|whatsapp|wholesale/i, name)
})

test('wherever the price is shown, so are the plan’s dates and what follows it', () => {
  for (const [name, text] of Object.entries(html)) {
    if (!text.includes(`${site.price} for`) && !text.includes(`${site.price} <`)) continue
    for (const fact of [site.planFrom, site.planUntil, `${site.nextPlan} plan, which is ${site.nextPrice}`]) {
      assert.ok(text.includes(fact), `${name}: shows the price but not “${fact}”`)
    }
  }
  assert.ok(html['index.html'].includes(site.planUntil))
})

test('the home page downloads under 500 KB on a phone', () => {
  const files = ['index.html', 'styles.css', 'assets/archivo.woff2', 'assets/logo.svg', 'assets/logo-white.svg',
    'assets/home-till-phone.webp', 'assets/home-day-profit.webp', 'assets/favicon.png',
    ...readdirSync(join(out, 'assets/art')).map((name) => `assets/art/${name}`)]
  const total = files.reduce((sum, path) => sum + statSync(join(out, path)).size, 0)
  assert.ok(total < 500_000, `${total} bytes`)
  // WhatsApp leaves the picture out of a link's preview when the file is too big.
  assert.ok(readdirSync(join(out, 'assets')).every((name) => statSync(join(out, 'assets', name)).size < 300_000))
})

test('the domain hosting sends the same security headers as Azure', () => {
  const { globalHeaders } = JSON.parse(readFileSync(new URL('../staticwebapp.config.json', import.meta.url), 'utf8'))
  const rules = htaccess()
  assert.ok(rules.startsWith(HTACCESS_MARK))
  for (const [name, value] of Object.entries(globalHeaders)) assert.ok(rules.includes(`${name} "${value}"`), name)
  assert.ok(!existsSync(join(out, '.htaccess')), 'only the build for the domain carries it')
})

// The owner asked on 2026-12-27 for less text and more pictures (docs/pages.md).
test('the home page stays short: what is seen without opening a question', () => {
  const main = html['index.html'].match(/<main[^>]*>([\s\S]*)<\/main>/)[1].replace(/<\/summary>[\s\S]*?<\/details>/g, ' ')
  const words = main.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length
  assert.ok(words <= 450, `${words} words`)
})

const mainOf = (path) => html[pageAt(path)].match(/<main[^>]*>([\s\S]*)<\/main>/)[1]

// The owner asked on 2026-12-29 for the supplier portal to be there and left as coming soon (docs/pages.md).
test('the supplier portal says coming soon and offers nothing to sign up for', () => {
  assert.match(mainOf('/suppliers'), /Coming soon/)
  assert.doesNotMatch(mainOf('/suppliers'), /href="https:/)
  for (const [name, text] of Object.entries(html)) assert.ok(text.includes('href="/suppliers"'), `${name}: no link to it`)
})

// The owner asked on 2026-12-30 for "be a reseller". The commission is not set, so no page may name one.
test('Home and the partners page lead to the reseller sign-up and name no percentage', () => {
  for (const path of ['/', '/partners']) {
    assert.ok(mainOf(path).includes(`href="${site.reseller}"`), path)
    assert.doesNotMatch(mainOf(path), /\d ?%/, path)
  }
  for (const [name, text] of Object.entries(html)) assert.ok(text.includes('href="/partners"'), `${name}: no link to it`)
})
