# DraftGuard Assist trial server

This small Cloudflare Worker lets APCO try DraftGuard Assist on the GitHub page without anyone typing an API key. The Claude API key stays on the server as a secret. Visitors type a trial code that you give them.

## Before you start

1. Create a Claude API key at https://console.anthropic.com (Settings > API keys). The API is billed per use and is separate from a Claude.ai subscription.
2. In the Claude Console, set a monthly spend limit for the key, so a trial cannot run up a large bill.
3. Create a free Cloudflare account at https://dash.cloudflare.com and install Node.js.

## Deploy

```bash
cd worker
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY   # paste the Claude API key
npx wrangler secret put TRIAL_CODE          # choose the code you will give APCO
npx wrangler deploy
```

Wrangler prints the address, for example `https://draftguard-assist.<your-subdomain>.workers.dev`.

## Connect the page

Open `config.js` in the GitHub repository, paste that address into `assistantEndpoint`, and commit. Visitors then see a trial-code box on the AI assistant tab.

## Good to know

- Only pages from the addresses in `ALLOWED_ORIGINS` can use the server. Add your own domain there if you move the page.
- To end the trial, change `TRIAL_CODE` with `npx wrangler secret put TRIAL_CODE`, or delete the worker.
- Each question costs the Claude Opus 5.5 rate for its tokens. Check the current price at https://platform.claude.com/docs/en/models/overview.
