# Standards

## Words

- Thaluwe is a commerce platform for the whole shop. The till is one part of it. "Till" means only the selling screen.
- Plain South African English that a shop owner uses: shop, till, back office, no signal, cash up. Not tenant,
  terminal, portal, offline-first or subscription. "Supplier portal" is a name, so it stays. Someone who brings shops is a "reseller".
- Only claim what works today. No made-up customers, numbers or reviews.
- Apps that are not open are marked "Coming soon", with no date. Wholesale is not named for now.
- The only contact is the email address in `src/site.json`. No phone number and no WhatsApp. The community is the Facebook page.

## Looks

- Colours are the variables at the top of `src/styles.css`. Text on green is always navy; white on it is too faint.
- Archivo is the only typeface, served from this site. The logo is the straight T, never redrawn.
- Two product pictures at most on the home page: enough to sell it, not a tour. No other company's brand in them.
- A picture first, then a few words. On Home a section is a heading, its drawing and one line at most; detail goes in the
  questions at the bottom, which start closed. A test holds what is visible to 450 words.
- Drawings are flat SVGs in `src/assets/art`, 240 by 180, in the site's colours, with no words inside them.
- Every page works from 320 pixels wide with no sideways scrolling. Buttons and menu links are at least 44 pixels tall.
- WCAG 2.2 AA: a visible focus ring, headings in order, words for every picture.

## Code

- Plain HTML and CSS. No script, no cookies, no tracking and no packages. The security policy in
  `staticwebapp.config.json` blocks scripts and inline styles.
- A page is a file in `src/pages`: a JSON header, a line of `---`, then its HTML. The top and bottom are in
  `src/layout.html`.
- `"draft": true` shows a notice, keeps the page out of search engines and leaves it, and the footer's link to it, out of a
  release. Remove it only when the owner has approved the text.
- The home page stays under 500 KB on a phone, because owners pay for data.
