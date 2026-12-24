# Pages

| Page | Address | For |
|:--|:--|:--|
| Home | `/` | What Thaluwe is, who it is for, the price and the way to a trial |
| Help | `/help` | Signing up, setting up a till, PINs, installing, paying |
| Terms of use | `/terms` | **Draft.** Sign-up will ask owners to accept it |
| Privacy notice | `/privacy` | **Draft.** Sign-up will ask owners to read it |
| Not found | `/404` | Any address that does not exist |

The design is [Thaluwe website design](https://claude.ai/artifact/UmrYQwMB26yn8jN4Fv7Y5s) and the reasons behind it are in
[the plan](https://claude.ai/artifact/3c8RBMUsTiU3xqgdqGDqpa). Both open only for the owner unless shared.

## Decided by the owner, 23 December 2026

- Any shop can sign up from the site.
- R100 for 30 days, after a free trial of 30 days.
- Thaluwe is presented as a commerce platform, not just another POS.
- Show enough of the till to sell it, and no more.
- The supplier portal and the marketplace are "Coming soon". Wholesale stays off the site for now.
- 24 December: the way a kota sale brings the stock down, and the stock count, is a selling point of its own on Home.
- Contact is by email only. The address reads "Sasolburg, Free State, 1949".

## Where the facts come from

| Fact on the site | Source | When it changes |
|:--|:--|:--|
| Price, days, trial | The Pilot plan in Admin | Change `src/site.json` the same day |
| 7 more days after a plan runs out | `Subscriptions:Prepaid:GraceDays` in thaluwe-commerce-api | `src/site.json` |
| Buttons and screens named in Help | thaluwe-pos-web and the texts in thaluwe-commerce-api | `src/pages/help.html` |
| Everyone added gets the owner's rights | Hub: tills, registers and staff, issue 1 | Remove the warning in Help when cashier roles exist |

## Pictures

The till and the day's figures are real screens with demo data and plain product names. `share.jpg`, the picture a
shared link shows, is a screenshot of `tools/share.html` at 1200 by 630.
