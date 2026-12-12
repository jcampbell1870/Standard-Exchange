# Standard Exchange: launch-readiness and compliance roadmap

**Status: research and professional review required; no authorization is represented here.** This is a preliminary issue list, not legal, tax, investment, or regulatory advice. No conclusion that Standard Exchange can legally operate in Alberta, elsewhere in Canada, or El Salvador has been made. The prototype is not an exchange, broker, dealer, custodian, money-services business, or trading system.

## Proposed scope to define

Before seeking approvals, document the legal entity and ownership, where customers and staff will be located, customer types, instruments and counterparties, order execution/clearing/settlement model, custody and client-money flows, fiat and currency conversion flows, market-data sourcing, and whether products are spot, securities, futures, options, CFDs, or other derivatives. “Penny stock,” “OTC,” “FX,” and “commodities” are not sufficiently precise product classifications for a licensing determination.

## Alberta and Canada: counsel/regulator questions

Have Canadian securities and derivatives counsel determine, product by product and customer location by customer location:

- Which provincial/territorial securities, derivatives, and marketplace requirements apply to the proposed order-matching, routing, dealing, advising, or custodial activities, including whether registration, marketplace recognition, exemption, or an authorized intermediary is required.
- Whether OTC securities can be offered to the intended customers, which venues and securities are eligible, and what disclosure, client onboarding, suitability/appropriateness, risk, supervision, market-integrity, and complaint-handling obligations apply.
- Whether the proposed spot-FX service is money transmission, payment, dealing, a derivative, or another regulated activity; identify any federal or provincial requirements for the actual funds flow and custody model.
- Applicable anti-money-laundering, sanctions, identity verification, recordkeeping, privacy, cybersecurity, consumer-protection, tax, and reporting obligations, including whether FINTRAC registration or other reporting applies to the specific service.
- Whether commodity products are physical/spot products or derivatives, and what registration, venue, clearing, margin, disclosure, and client-protection rules follow from that distinction.
- Whether CIRO membership or an approved carrying/clearing relationship is required or commercially necessary for the chosen securities business model; do not assume either applies without advice.

The Alberta Securities Commission is Alberta's securities regulator. Obtain direction from the ASC and other relevant Canadian authorities rather than relying on this checklist. Official starting points: [ASC](https://www.asc.ca/), [Canadian Securities Administrators](https://www.securities-administrators.ca/), [CIRO](https://www.ciro.ca/), and [FINTRAC](https://fintrac-canafe.canada.ca/).

## El Salvador: counsel/regulator questions

Engage Salvadoran counsel to map the exact entity, products, customers, and funds flows to local law, then obtain regulator-specific guidance. Confirm at minimum:

- Which authority supervises each proposed activity and whether local authorization, registration, a local entity, representative, or approved infrastructure is required.
- Whether securities, exchange, brokerage, collective investment, derivatives, foreign-exchange, payment, remittance, custody, and commodity activities are regulated separately, and whether any cross-border or solicitation rules apply.
- Applicable customer due diligence, AML/CFT, sanctions, recordkeeping, cybersecurity, data-protection, complaints, disclosure, tax, and consumer-protection obligations.
- Whether the proposed settlement currencies, payment rails, custody arrangements, and any local-currency intervention activity are permitted and require specific approvals or disclosures.

The [Superintendencia del Sistema Financiero (SSF)](https://ssf.gob.sv/) is a regulator to consult for the activities within its remit; do not assume it is the only relevant authority. Obtain written, product-specific advice on competent authorities and required approvals before pilot or launch.

## Fees and currency-intervention design

- **Penny stocks:** the prototype models a flat US$5 per simulated ticket. Define whether “per trade” means per order, fill, partial fill, or round trip; address currency conversion, cancellations, corrections, taxes, and fee disclosure before implementation.
- **FX:** the prototype models 2% of the entered USD notional. Specify the fee base, quote currency, execution spread, rounding, conversion source/time, and how fee collection works in every pair.
- **Low-value currency allocation:** the demo only earmarks the illustrative 2% fee amount as a quantity at a user-entered USD-per-unit rate when that rate is below US$0.05. It does not purchase currency, move funds, or change the simulated exchange rate. A real program would need approved funding and custody, a transparent and lawful execution and allocation mandate, market-integrity safeguards, risk limits, accounting/audit controls, customer disclosures, conflict management, and regulatory approval where required. No price increase can be promised; market prices depend on supply and demand and other conditions.
- **Commodities:** no fee, instrument list, or execution model was supplied. Keep this market disabled until fees and product scope are approved and its regulatory treatment is reviewed.

## Minimum launch gates

1. Obtain written legal opinions for both jurisdictions covering the final products, customer locations, legal entities, execution model, custody, settlement, and marketing.
2. Confirm all required registrations, exemptions, memberships, approvals, and third-party arrangements directly with the competent regulators and counterparties; complete them before solicitation or trading.
3. Approve customer disclosures, fee schedule, eligibility rules, AML/sanctions controls, safeguarding/custody, privacy/security program, incident response, complaints, record retention, and audit procedures.
4. Independently validate the intervention-reserve model, including economic limits and potential adverse effects. Do not market the mechanism as guaranteed stabilization or appreciation.
5. Keep testing in a sandbox or paper environment until every gate is documented as satisfied. This repository's simulator must not be connected to production accounts, orders, or funds.
