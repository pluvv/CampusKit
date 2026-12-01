# CampusKit

**Practical semester tools for Indian college students.**

CampusKit is a lightweight, mobile-friendly static website. It includes four browser-based tools:

- Credit-weighted SGPA calculator and projected CGPA calculator
- Attendance percentage and attendance recovery calculator
- Exam/deadline countdown
- Daily study-block planner with a downloadable text plan

## Project status

- [x] Website and responsive UI
- [x] Calculator and planner logic
- [x] Local-only study-plan persistence
- [x] SEO title, description and social preview metadata
- [x] GitHub Pages deployment workflow
- [ ] GitHub Pages enabled in repository settings
- [ ] Seller account, product upload and checkout URL
- [ ] Live sales and delivery test

The Exam Reset Kit section currently advertises a planned ₹149 product. **Checkout is intentionally disabled** until a real storefront URL is configured. This prevents the site from pretending to accept payments or taking money without a delivery system.

## Run locally

Open `index.html` in a browser. No build step, package install, database or API key is required.

## Deploy online (Render Blueprint)

A free static-site Blueprint is included in `render.yaml`. It publishes the repository root as a static site, with no build step or paid infrastructure.

To activate it, connect the GitHub repository in a Render account, open **New → Blueprint**, select this repository and approve the `campuskit` static site. Render assigns an `onrender.com` URL and automatically redeploys on pushes to `main`. Static sites are free to deploy; usage counts against the workspace's included bandwidth and pipeline amounts. See [Render static-site docs](https://render.com/docs/static-sites) and [free plan details](https://render.com/docs/free).

GitHub Pages is also configured as an optional alternative. It requires **Settings → Pages → Build and deployment → Source: GitHub Actions** before the workflow in `.github/workflows/pages.yml` can deploy. The connected GitHub integration cannot enable that repository setting directly.

## Connect a real product checkout

The product CTA is not active yet. To activate it:

1. Create a seller account with a digital-download storefront that supports Indian buyers and a payout method you can verify.
2. Upload the actual Exam Reset Kit download and set its price.
3. Complete identity, bank and tax details requested by the storefront.
4. Copy the product's real checkout URL.
5. In `app.js`, replace the empty `CHECKOUT_URL` constant near the top with that URL, then commit the change.
6. Test checkout and automatic file delivery using the provider's documented test process before promoting it.

Do not put bank credentials, UPI PINs, API secrets or private tokens in this repository.

A hosted checkout may accept a buyer's payment immediately but pay out later. Check the storefront's current fees, settlement schedule, minimum payout and refund rules before choosing it. A successful sale is not the same as cash reaching a bank account.

## Privacy

The calculators run in the browser. The study plan is optionally saved in browser local storage so it can remain after a refresh. CampusKit does not send course marks, attendance or study tasks to a server.

## Academic accuracy

The tools use common credit-weighted GPA and attendance arithmetic. University grading schemes, rounding policies, attendance exemptions and subject-level rules vary. Always verify against your institution's official rules.

## License

No open-source license is included yet. Unless a license is added, default copyright restrictions apply.
