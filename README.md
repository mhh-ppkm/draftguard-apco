# DraftGuard · ID Fan Predictive Maintenance (Prototype 1)

Predictive maintenance and pre-failure alarms for the boiler induced-draft (ID) fans at the Attarat Oil Shale Power Plant, Jordan. Prepared for Attarat Power Company (APCO).

Developed by **Ir. Ts. Dr. Muhammad Hafiz HASSAN**, School of Mechanical Engineering, Universiti Sains Malaysia.

## Read this before you publish

This package holds real plant data: the ID Fan 1A DCS record from January 2023 to February 2026 (`dcs_daily.json`) and the OMCO fault notifications and maintenance history (`data.json`, `knowledge_base.jsonl`). A GitHub Pages site is open to anyone on the internet, even when the repository itself is private. Get APCO's written agreement before you put these files on GitHub Pages. If APCO does not agree, share the Claude-hosted version with named people instead.

## What is in the package

| File | What it does |
|---|---|
| `index.html` | The whole app: overview, live 3D monitor, alarms, prediction model, action plan, data library, integration plan, outbox, AI assistant, setup |
| `data.json` | ID Fan 1A route readings, events, fault notifications, DCS limits and the trained model |
| `dcs_daily.json` | Daily summary of 320,870 five-minute DCS samples, Jan 2023 to Feb 2026 |
| `knowledge_base.jsonl` | The same knowledge as one record per line, ready for a plant-side AI system |
| `config.js` | Settings for DraftGuard Assist (no keys) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Let phones install DraftGuard as an app and keep it working offline |
| `usm-logo.jpg` | USM logo |
| `worker/` | Optional trial server for DraftGuard Assist, kept outside GitHub Pages |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Put it on GitHub Pages

1. Sign in to GitHub as **mhh-ppkm** and create a new repository named `draftguard-apco`.
2. Choose **Add file > Upload files**, drag in every file and the `worker` folder from this package, and press **Commit changes**.
3. Open **Settings > Pages**. Under **Build and deployment**, pick **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the app is live at **https://mhh-ppkm.github.io/draftguard-apco/**.

To update the app later, upload the new `index.html` over the old one. The phone app picks up the change the next time it opens with a signal.

## DraftGuard Assist (the AI assistant)

The AI assistant tab offers up to three ways in. Turn them on in `config.js`.

1. **On Claude.** The same app is hosted on Claude, where DraftGuard Assist runs on Claude Opus 5.5 for anyone signed in to Claude. On claude.ai, open the artifact, choose **Share**, and allow anyone with the link. The link is already in `config.js`.
2. **Trial code.** Deploy the small trial server in `worker/` (instructions in `worker/README.md`), paste its address into `assistantEndpoint`, and give APCO the trial code. The Claude API key stays on the server and never appears on GitHub.
3. **Own API key.** A visitor can paste their own Claude API key. It stays in that browser and is sent only to Anthropic.

Never put an API key in `config.js` or anywhere else in the repository. Anything in the repository is public.

## On the phone

Open the GitHub Pages link on the phone and choose **Add to Home Screen**. Then go to **Setup > Phone app and notifications** and press **Enable phone notifications**. On iPhone, notifications work only after DraftGuard has been added to the Home Screen (iOS 16.4 or later).

## What the prototype shows

- Live health index and predicted time to the alarm limit for all four ID fans
- Nine numbered failure points on the 3D fan, an x-ray view of the bearings and motor, and an automatic zoom to the exact point when an alarm fires
- Alarm sound, voice and a step-by-step operator response checklist
- An action plan from the 2022 to 2026 records, with interim actions that buy time
- A zero-failure counter, the last failure on record and the most frequent failure

ID Fan 1A uses the real records. Fans 1B, 2A and 2B run on the simulator because no history was supplied for them.
