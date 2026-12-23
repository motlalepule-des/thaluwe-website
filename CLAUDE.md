# CLAUDE.md — `thaluwe-website`

The public marketing website at thaluwe.co.za. Read [STANDARDS.md](./STANDARDS.md) before changing anything, and
[docs/pages.md](./docs/pages.md) before changing words. The system as a whole is described in the hub,
[thaluwe-docs](https://github.com/motlalepule-des/thaluwe-docs).

- Work on a branch, never on `main`. Pull the latest `main` first.
- Claim only what a shop can use today. Check it in the code or the hub, not from memory.
- Facts that repeat (price, trial, email, company) live in `src/site.json`, once.
- Update `docs/` and the test cases in the same pull request.
- Before the pull request: `npm test && npm run build`, then look at the changed pages at 1280 and 390 pixels wide.
- When GitHub Actions minutes are used up, put `[skip ci]` in commit messages and run the checks locally.
