# Deployment — Cloudflare Workers

## Isolation requirement

The app is configured as a separate Cloudflare Worker named `rioplatense-spanish`. It is not connected to an existing website, Pages project, custom domain, DNS zone, route, or deployment pipeline.

The initial deployment should use the Worker-provided `workers.dev` address only. Do not add a subdomain or custom-domain route for this project unless the owner explicitly asks for it.

## Deploy from Windows PowerShell

From the repository root:

```powershell
Set-Location .\rioplatense-spanish
npm install
npm test
npm run build
npx wrangler login
npx wrangler deploy
```

Review the deployment target shown by Wrangler before confirming. The configured Worker name is `rioplatense-spanish`.

## Verify deployment

- Confirm the Worker name is `rioplatense-spanish`.
- Confirm no custom-domain route was added.
- Open the generated `workers.dev` URL.
- Complete one lesson and confirm progress survives a reload.
- Install the PWA if supported by the browser.
- Load the app while online, then test in offline mode.

## Rollback

Use Cloudflare Workers versions/deployments to roll back this Worker only. Do not roll back, edit, or delete another Worker or the user's existing website as part of this project.

## Current deployment status

No deployment has been performed. Deployment requires the owner's local Cloudflare authorization and should occur only after a successful production build and local PWA validation.
