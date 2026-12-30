# Test cases

The website has no feature in the hub's catalogue yet, so its cases use the prefix `WEB`.

## Automatic: `npm test`

| Case | Checks |
|:--|:--|
| WEB-UNIT-001 | Every link, picture and jump within the site leads somewhere |
| WEB-UNIT-002 | One main heading, a title of its own and a short description on each page |
| WEB-UNIT-003 | Every picture has words and a fixed size |
| WEB-UNIT-004 | No script and no inline style |
| WEB-UNIT-005 | Only a draft may hold a `[TBC]` |
| WEB-UNIT-006 | A draft says so and stays out of search |
| WEB-UNIT-010 | A release holds no draft and no link to one |
| WEB-UNIT-007 | The site map lists every finished page and nothing else |
| WEB-UNIT-008 | No phone number, WhatsApp or wholesale |
| WEB-UNIT-009 | The home page is under 500 KB on a phone |
| WEB-UNIT-012 | Wherever the price is shown, so are the Pilot plan’s dates and the next plan’s price |
| WEB-UNIT-011 | The domain hosting sends the same security headers as Azure |
| WEB-UNIT-013 | Home stays under 450 visible words |
| WEB-UNIT-014 | The supplier portal page says "Coming soon", is linked from every page, and offers no sign-up of its own |
| WEB-UNIT-015 | Home and `/partners` lead to the reseller sign-up, every page links to `/partners`, and no percentage is named |

## By hand, before a release

| Case | Steps | Expected |
|:--|:--|:--|
| WEB-UI-001 | Open each page at 1280, 390 and 320 pixels wide | Nothing is cut off and nothing scrolls sideways |
| WEB-UI-002 | Go through the home page with the Tab key only | The focus ring is always visible, and Enter opens each question |
| WEB-UI-003 | Tap **Try it free for 30 days** | The sign-up form opens in Admin |
| WEB-UI-004 | Look for Help on the site, and open `/help` | No link to it, and the "We can't find that page" page. Home says Help is in Admin and the till |
| WEB-UI-005 | Send the address to yourself on WhatsApp | The preview shows the logo and the headline |
| WEB-UI-006 | Open an address that does not exist | The "We can't find that page" page, with a way home |
| WEB-UI-007 | On the domain, open `http://thaluwe.co.za`, and `https://www.thaluwe.co.za` once `www` points at the same hosting | Ends at `https://thaluwe.co.za` |
| WEB-UI-008 | Release to the domain with an extra file in the web folder | The file is still there afterwards |
| WEB-UI-009 | Open Home at 320, 390 and 1280 pixels wide and scroll to the end | Every drawing shows, and the kota's five layers line up with their names |
| WEB-UI-011 | At the bottom of Home, tap **Follow us on Facebook** | The Thaluwe page opens on Facebook |
| WEB-UI-010 | Open `/suppliers` from the bottom of Home, then tap **Email us to hear when it opens** | It says "Coming soon" with its drawing, and an email to us opens with the portal as its subject |
| WEB-UI-012 | On Home and on `/partners`, tap **Sign up as a reseller** | The reseller sign-up form opens in Admin |
