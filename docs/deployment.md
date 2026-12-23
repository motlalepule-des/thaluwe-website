# Putting the website online

The site runs on the Azure Static Web Apps Free plan, which has no monthly fee. Nothing goes online by itself: a
person runs the pipeline.

## The pipeline, once

In Azure DevOps, create a pipeline from `azure-pipelines/deploy.yml` in this repository. It uses the
`thaluwe-azure-prod` connection and the `prod` environment, so it asks for the same approval as the other apps.

## Release

1. Run the pipeline. It tests, builds, creates the site if needed, uploads the pages and checks that they answer.
2. Open the address it prints (`https://….azurestaticapps.net`) on a phone and look at every page.

Pages marked `"draft": true` are left out of a release. To put the terms and the privacy notice online, have them checked,
fill in every `[TBC]`, remove the mark from both pages and release again.

## Point thaluwe.co.za at it

1. At the domain registrar, add a CNAME record: `www` to the site's `….azurestaticapps.net` address.
2. Set `customDomain` to `www.thaluwe.co.za` in `infra/env/prod.bicepparam` and run the pipeline again.
3. The bare name `thaluwe.co.za` cannot be a CNAME. Check what the registrar offers. Either it forwards the bare name
   to `www`, or Azure takes it as a second domain. Not decided yet.
4. If `www` becomes the main address, change `origin` in `src/site.json` to match.

Change only the web records. Leave the mail records (MX and TXT) and `admin`, `pos`, `api` and `identity` alone.

## After it is live

Set the terms and privacy versions and addresses in the API's sign-up settings (`Identity:SignUp`), so new shops accept
them. thaluwe-commerce-api's `infra/main.bicep` has no parameters for these yet.
