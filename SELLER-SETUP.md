# CampusKit launch checklist

This file contains public product setup information only. Never commit PAN, bank, identity, login, API-key, or payment details to this repository.

## Product

- Product name: CampusKit Exam Reset Kit
- Product type: Digital download / PDF
- Suggested launch price: INR 149 (one-time)
- File to upload: `CampusKit-Exam-Reset-Kit.pdf`
- Public preview: `https://pluvv-campuskit-2026.onrender.com/sample.html` (only after Render deployment succeeds and the generated hostname is confirmed)
- Listing image: use the CampusKit Exam Reset Kit cover image supplied separately.

## Storefront setup

1. Create and verify your own seller account with a provider that supports Indian payouts and digital-file delivery. Instamojo's official digital-products guide describes uploading an eBook/PDF and selling it through a free store: https://www.instamojo.com/blog/how-to-sell-digital-products-online/
2. Complete the seller's identity, tax and payout verification directly in the provider's secure dashboard. Do not send these details in ChatGPT or commit them to GitHub.
3. Create a **Digital Product** listing, not a physical/shipping product.
4. Upload the PDF file and add the product description below.
5. Set the one-time price to INR 149. Verify the provider's current transaction fee before publishing: https://www.instamojo.com/fee-calculator
6. Confirm automatic post-payment delivery and test the buyer's email/download flow using the provider's test mode or a small test order where available.
7. Copy the resulting public checkout URL. Keep it private until the PDF delivery has been tested.

## Product description

**Turn a crowded syllabus into a clear 7-day study plan.**

The CampusKit Exam Reset Kit is a printable A4 workbook for university students who need to organise revision without building a complicated system.

Inside:
- A 20-minute exam reset to get priorities out of your head and onto paper.
- A subject-wise syllabus rescue map.
- A seven-day sprint plan.
- A chapter and topic tracker.
- Daily time-block planning sheets.
- An active-recall log.
- A mock-test error analysis sheet.
- Practical/viva preparation checklist.
- Exam-eve and post-exam review prompts.

**Format:** 10-page PDF, A4, instant digital download after payment.
**Suggested price:** ₹149, one-time.
**Important:** This is a planning workbook, not a promise of grades or academic results.

## Website deployment

A Render static-site Blueprint is included at `render.yaml`. A Render account must be connected to the GitHub repository and the Blueprint must be approved in the Render dashboard. Static sites are free to deploy according to Render's documentation: https://render.com/docs/static-sites and https://render.com/docs/free.

Once Render gives the site its final hostname, replace the temporary preview URL above with that verified URL. Add the storefront checkout link to the website only after the digital delivery test succeeds.
