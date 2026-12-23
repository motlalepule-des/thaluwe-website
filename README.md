# thaluwe-website

The public website at **thaluwe.co.za**: what Thaluwe is, what it costs, and the way to a free trial. It is for
shop owners. It is not the marketplace, which is a separate app.

```bash
npm test            # links, pictures, headings, drafts, page weight
npm run build       # writes dist/
npm run serve       # http://localhost:4300, with the host's own headers
```

Needs Node 22 and nothing else: there are no packages to install. The site is plain HTML and CSS.

- [STANDARDS.md](./STANDARDS.md): the rules for words, looks and code
- [docs/pages.md](./docs/pages.md): what each page is for, and where its facts come from
- [docs/deployment.md](./docs/deployment.md): putting it online, step by step
- [docs/testing](./docs/testing/README.md): test cases

The terms and the privacy notice are drafts. A release leaves them out, with the links to them, until they are final.
