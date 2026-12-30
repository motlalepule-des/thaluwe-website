# Pages

| Page | Address | For |
|:--|:--|:--|
| Home | `/` | What Thaluwe is, who it is for, the price and the way to a trial |
| Supplier portal | `/suppliers` | **Coming soon.** For businesses that supply shops. Nothing to sign in to yet |
| Become a reseller | `/partners` | For people who bring shops to Thaluwe. Leads to the reseller sign-up in Admin |
| Terms of use | `/terms` | **Draft.** Sign-up will ask owners to accept it |
| Privacy notice | `/privacy` | **Draft.** Sign-up will ask owners to read it |
| Not found | `/404` | Any address that does not exist |

The design is [Thaluwe website design](https://claude.ai/artifact/UmrYQwMB26yn8jN4Fv7Y5s) and the reasons behind it are in
[the plan](https://claude.ai/artifact/3c8RBMUsTiU3xqgdqGDqpa). Both open only for the owner unless shared.

## Decided by the owner, 23 December 2026

- Any shop can sign up from the site.
- R100 for 30 days, after a free trial of 30 days.
- The Pilot plan is valid from 1 January to 31 December 2027 only. After that shops need to move to Starter, R150 for 30 days (2026-12-27). Say so wherever the price is shown.
- Thaluwe is presented as a commerce platform, not just another POS.
- Show enough of the till to sell it, and no more.
- The supplier portal and the marketplace are "Coming soon". Wholesale stays off the site for now.
- 24 December: the way a kota sale brings the stock down, and the stock count, is a selling point of its own on Home.
- 27 December: no Help on the public site. It lives in Admin and in the till, where it can be searched
  (`src/features/help/content` in thaluwe-admin-web and thaluwe-pos-web).
- 27 December: less text and more pictures on Home, so people don't get lost in it.
- 29 December: a page each for the supplier portal and the partner portal, left as "Coming soon". No date, fee or commission on them.
- 29 December: Home asks "Do you want a POS, or help to run your business?" right after the first screen, then
  "As the owner, know your targets" (sales targets, `RPT-017`, open in Admin). The word limit went from 340 to 420 for these and the community.
- 29 December: Home ends with "Be part of the Thaluwe community", which leads to the Facebook page.
- 30 December: "Become a reseller" is on Home and replaces the partner portal's "Coming soon" page, because reseller sign-up is open
  in Admin (`RSL-008`). The word limit went to 450 for it. No commission percentage on the site until the owner has set one.
- Contact is by email only. The address reads "Sasolburg, Free State, 1949".

## Where the facts come from

| Fact on the site | Source | When it changes |
|:--|:--|:--|
| Price, days, trial | The Pilot plan in Admin | Change `src/site.json` the same day |
| Pilot’s last day, the next plan and its price | The last day and next plan of Pilot in Admin | Change `src/site.json` the same day |
| 7 more days after a plan runs out | `Subscriptions:Prepaid:GraceDays` in thaluwe-commerce-api | `src/site.json` |

## Pictures

The till and the day's figures are real screens with demo data and plain product names. `share.jpg`, the picture a
shared link shows, is a screenshot of `tools/share.html` at 1200 by 630.
