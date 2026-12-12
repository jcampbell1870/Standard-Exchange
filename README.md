# Standard Exchange

A paper-trading prototype and launch-readiness outline for a proposed exchange serving users in Alberta, Canada, and El Salvador. **This repository is not a licensed exchange and does not execute, route, or settle trades.** Nothing here establishes that the proposed business may legally operate in either jurisdiction.

## Prototype

Open `index.html` in a modern browser. It simulates tickets for penny stocks (including OTC-marked symbols) and FX. It applies the requested **$5 flat penny-stock ticket fee** and **2% FX fee**. For an FX ticket where the selected low-value currency is priced below **US$0.05 per unit**, it earmarks the simulated fee as an amount of that currency in an intervention reserve. The calculation is illustrative only: a reserve allocation does not itself guarantee or cause a market-price increase. The page makes no network requests and handles no real money or personal data.

A commodity-trading fee was not specified, so commodity tickets are intentionally unavailable until a fee and product scope are approved. OTC labels are user-entered examples, not evidence that a security is listed, eligible, or tradable.

## Run

No build step or dependencies are required. Open `index.html` directly, or serve this directory with any static web server.

## Before any real launch

Review [`docs/compliance-roadmap.md`](docs/compliance-roadmap.md) with qualified securities, derivatives, payments, tax, and privacy counsel in both target jurisdictions. Obtain regulator-specific advice and written confirmation of required registrations, memberships, permissions, and operating arrangements before accepting customers or orders. The roadmap is issue-spotting, not legal advice or a determination of eligibility.
