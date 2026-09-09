# Funnel v1 receipts

Scope: local work in `D:/Gyzor/systemsnotluck-links`, on `funnel-v1` only. No push, remote/config edits, deployment, or changes to main. Starting main commit: `71e73dbd20759730537b28e336c87aff7dc47c96`. The existing ElevenLabs page was untracked when work began; it is included in this requested rebuild.

## What was built

- `index.html`: hero, three-step path, two YouTube players inside 4px phone frames, sample automatic reply, primary email-kit offer, all six original tools, all three templates, Garrett introduction, and the three required disclosures.
- `start/ghl/index.html`: matching layout, original price/signup details, snapshot setup walkthrough, unchanged trial/snapshot URLs, and the missed-call email kit.
- `start/n8n/index.html`: matching layout, original price/signup details, import-based walkthrough aligned with the actual included workflow, ZIP download, and the form-to-CRM email kit.
- `start/elevenlabs/index.html`: matching layout, original price/signup details, voice-over walkthrough and a short usable sample script, plus access to the existing automation kits.
- `templates/index.html`: three template cards, direct downloads, template-specific email links, and native expandable full walkthroughs. Anchored links open the appropriate walkthrough.
- `templates/ghl-missed-call-textback/index.html`: responsive installation walkthrough, unchanged snapshot URL, account guidance, and the missed-call email kit.
- `scripts/build-funnel.mjs` and `scripts/funnel.css`: one authoring source that generates static HTML with inline CSS and small inline JavaScript. The existing `node templates/build.js` command delegates to it and reproduces the checked HTML byte-for-byte.
- Local Archivo font, its license, system body font, reduced-motion support, and native light/dark themes. No external font requests, frameworks, or image libraries in the pages.

## Files read

The six original HTML files listed above; `assets/garrett.jpg` (visually inspected); `templates/build.js`; `templates/md2html.js`; `templates/_readme-html.json`; the `assets/`, `start/`, and `templates/` inventories; generated HTML and verification outputs; `scripts/source-contract.json`.

Read-only context: `D:/Gyzor/AGENTS.md`, `D:/Gyzor/brain/START-HERE.md`, `D:/Gyzor/brain/CLAUDE.md`, `D:/Gyzor/brain/TASKS.md`, and `D:/Gyzor/brain/gyzor-marketing/AFFILIATE-LINKS.md`. `D:/AGENTS.md`, the repository's `AGENTS.md`, and `D:/Gyzor/brain/memory/MEMORY.md` were checked and not found. No workspace memory or worklog was modified because the user explicitly restricted writes to this repository.

Skills read: `C:/Users/garre/.codex/plugins/cache/openai-curated-remote/vercel/0.21.4/skills/agent-browser/SKILL.md` and `C:/Users/garre/.agents/skills/framer/SKILL.md`. Framer was not applied to this explicitly local static-HTML task. The agent-browser connection was blocked by the local-network policy, so Chrome's debugging pipe was used without a network listener.

Font source: the existing local Archivo cache CSS at `D:/Gyzor/gyzor-agency/.next/dev/static/chunks/[next]_internal_font_google_archivo_9fe8d998_module_css_bad6b30c._.single.css` identifies the Latin font as `../media/75affa71d1e2f6a7-s.p.51cde8ff.woff2`. That 34,940-byte font was copied unchanged into this repository. License: [the Archivo project's OFL](https://raw.githubusercontent.com/google/fonts/main/ofl/archivo/OFL.txt), included as `assets/archivo-LICENSE.txt`.

## Source for every price line

These are preserved source statements, not newly researched or updated pricing. The original per-page hashes, outbound URLs, and exact price strings are recorded in `scripts/source-contract.json` and checked by the verifier. The original full HTML is retained locally in ignored `_preview/baseline.json`.

| Where shown | Tool | Exact source price copy | Source |
|---|---|---|---|
| Home tool card | GoHighLevel | 14-day free trial, then from $97/mo | Original `index.html`, GoHighLevel `.meta` |
| Home tool card | n8n | Free if you self-host, cloud plans from about $24/mo | Original `index.html`, n8n `.meta` |
| Home tool card | ElevenLabs | Free plan, no card | Original `index.html`, ElevenLabs `.meta` |
| Home tool card | Fathom | Free plan | Original `index.html`, Fathom `.meta` |
| Home tool card | Apollo | Free plan, no card | Original `index.html`, Apollo `.meta` |
| Home tool card | Framer | Free to build, paid to publish on your own domain | Original `index.html`, Framer `.meta` |
| GoHighLevel start page | GoHighLevel | GoHighLevel costs $97 to $297/mo depending on plan. There is no free-forever tier, but every plan opens with a 14-day free trial. | Original `start/ghl/index.html`, Price paragraph |
| n8n start page | n8n | n8n is free if you self-host it, or free for a limited trial on n8n Cloud. Either way you do not need to pay to follow along. | Original `start/n8n/index.html`, Price paragraph |
| ElevenLabs start page | ElevenLabs | ElevenLabs has a free tier, no card required. Voice cloning needs the Starter plan, around $5/mo, the cheapest paid unlock in this whole roster. | Original untracked `start/elevenlabs/index.html`, Price paragraph |

The template guides retain their original free-trial wording. The offer's free-guide wording is Garrett's verbatim task instruction. No new software price was invented.

## Links, deliberate choices, and verification limits

Both GoHighLevel URLs match the original HTML and registry byte-for-byte:

```text
https://www.gohighlevel.com/?fp_ref=1pdnbf
https://affiliates.gohighlevel.com/?fp_ref=1pdnbf&share=FcJmUrl3NwrHngClZg4G
```

n8n, ElevenLabs, Apollo, and Framer have no approved signup URL in either the source HTML or registry. Fathom has no signup link in the source. Their trial controls are visibly unavailable, with explanatory text. No tracking URL was invented. The original Instagram, YouTube, and TikTok links are unchanged.

Email capture deliberately uses the existing hosted-form link pattern to keep third-party form assets out of the initial page load. The picker and card buttons use exactly `https://api.leadconnectorhq.com/widget/form/W9yiMckzBnDlYQP9deBx?template_requested=<slug>` with only the three existing template slugs: `ghl-missed-call-textback`, `n8n-form-to-crm`, and `n8n-call-to-crm`. No new backend routing or email automation was created. Dedicated ElevenLabs, Apollo, and Framer email kits do not exist in the source; their guide buttons clearly route to the existing build picker. Fathom routes to the existing call-to-CRM kit. Direct ZIP and snapshot access remains available without email.

YouTube is loaded on tap. Both players create real iframe embeds for `vHD78hnFU-8` and `Wp2MyAfUkZk`; there are direct YouTube fallbacks and no-JavaScript iframe fallbacks. The custom phone covers are deliberate typography, not claimed video thumbnails. A reduced-motion-aware sample text-back provides the playful moment.

The web fetch tool could not retrieve the live GitHub Pages site, the two YouTube watch pages, or the hosted form. Direct network attempts to Google Fonts and local agent-browser CDP were blocked by sandbox policy. Thus live third-party destination availability, actual YouTube playback, affiliate attribution, form rendering, and email delivery remain unverified. No real form submission or outbound message was sent. All original source links were preserved and local destinations checked. No Lighthouse score is claimed; no Lighthouse package was installed.

## Verification

- Requested Chrome CLI screenshots ran for all six pages at 360, 390, 430, and 1280 pixels, with a 2400px window height.
- Windows Chrome's minimum native window width caused clipped narrow CLI captures. The same screenshot paths were then replaced using Chrome DevTools `Emulation.setDeviceMetricsOverride`, explicitly checking `innerWidth` equals the requested width before capture. This fixes the test viewport, without hiding page overflow.
- Light and dark schemes: all 48 combinations passed `document.documentElement.scrollWidth <= innerWidth` and `document.body.scrollWidth <= innerWidth`. No out-of-viewport elements were found. Expanded walkthroughs passed too.
- Full-page screenshots include expanded walkthroughs and the portrait. All six desktop pages and light/dark mobile contact sheets were visually inspected.
- Archivo loaded locally. Maximum complete local page payload: **76,957 bytes**, including inline CSS/JS, Archivo, and the portrait where used. YouTube loads only on interaction; the hosted form loads only after navigation.
- All three picker options were exercised; each resulting URL retained its selected template slug. Both video controls were exercised and their iframe URLs checked. No JavaScript exceptions occurred.
- Every original outbound destination remained present; the former form-embed script is intentionally unnecessary with hosted-link capture. Every local link target exists. The three template downloads are unchanged. Source prices and no-em-dash copy checks passed.
- The existing template build command regenerated all six verified pages without changing their hashes. `git diff --check` and Node syntax checks passed.

## Build and check commands

Working directory for shell commands: `D:/Gyzor/systemsnotluck-links`. Changes were made with `apply_patch` and PowerShell/Node file writes inside this directory. Exact browser arguments and protocol calls also live in `scripts/verify-funnel.mjs` and `scripts/chrome-pipe.mjs`; no npm dependencies are needed.

```powershell
git status --short --branch
git branch --list
git switch -c funnel-v1
git rev-parse HEAD
node --version
python --version
& 'C:/Users/garre/AppData/Roaming/npm/agent-browser.cmd' --version
node scripts/build-funnel.mjs
node scripts/verify-funnel.mjs
node scripts/verify-funnel.mjs --dom-only
node --check scripts/build-funnel.mjs
node --check scripts/verify-funnel.mjs
git diff --check
git diff --numstat
git rev-parse main
git branch --show-current
git check-ignore _preview/index-390.png
```

The final verification rerun uses the committed source contract instead of the ignored original HTML, making future checks reproducible. The `--dom-only` run repeats the 48 CDP checks and screenshots without repeating the 24 CLI launches.

## Screenshot paths and exact Chrome commands

The generated tables below list each primary requested screenshot. Additional `-dark.png`, `-full.png`, and `-dark-full.png` variants exist for every page and width. `_preview/` is ignored and none of its contents are committed. The machine-readable result is `_preview/verification.json`.

| Page | Width | Light screenshot | Dark screenshot | Scroll width, light/dark |
|---|---:|---|---|---|
| index.html | 360 | [index-360.png](D:/Gyzor/systemsnotluck-links/_preview/index-360.png) | [index-360-dark.png](D:/Gyzor/systemsnotluck-links/_preview/index-360-dark.png) | 360/360 |
| index.html | 390 | [index-390.png](D:/Gyzor/systemsnotluck-links/_preview/index-390.png) | [index-390-dark.png](D:/Gyzor/systemsnotluck-links/_preview/index-390-dark.png) | 390/390 |
| index.html | 430 | [index-430.png](D:/Gyzor/systemsnotluck-links/_preview/index-430.png) | [index-430-dark.png](D:/Gyzor/systemsnotluck-links/_preview/index-430-dark.png) | 430/430 |
| index.html | 1280 | [index-1280.png](D:/Gyzor/systemsnotluck-links/_preview/index-1280.png) | [index-1280-dark.png](D:/Gyzor/systemsnotluck-links/_preview/index-1280-dark.png) | 1280/1280 |
| start/ghl/index.html | 360 | [start-ghl-360.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-360.png) | [start-ghl-360-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-360-dark.png) | 360/360 |
| start/ghl/index.html | 390 | [start-ghl-390.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-390.png) | [start-ghl-390-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-390-dark.png) | 390/390 |
| start/ghl/index.html | 430 | [start-ghl-430.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-430.png) | [start-ghl-430-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-430-dark.png) | 430/430 |
| start/ghl/index.html | 1280 | [start-ghl-1280.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-1280.png) | [start-ghl-1280-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-ghl-1280-dark.png) | 1280/1280 |
| start/n8n/index.html | 360 | [start-n8n-360.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-360.png) | [start-n8n-360-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-360-dark.png) | 360/360 |
| start/n8n/index.html | 390 | [start-n8n-390.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-390.png) | [start-n8n-390-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-390-dark.png) | 390/390 |
| start/n8n/index.html | 430 | [start-n8n-430.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-430.png) | [start-n8n-430-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-430-dark.png) | 430/430 |
| start/n8n/index.html | 1280 | [start-n8n-1280.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-1280.png) | [start-n8n-1280-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-n8n-1280-dark.png) | 1280/1280 |
| start/elevenlabs/index.html | 360 | [start-elevenlabs-360.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-360.png) | [start-elevenlabs-360-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-360-dark.png) | 360/360 |
| start/elevenlabs/index.html | 390 | [start-elevenlabs-390.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-390.png) | [start-elevenlabs-390-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-390-dark.png) | 390/390 |
| start/elevenlabs/index.html | 430 | [start-elevenlabs-430.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-430.png) | [start-elevenlabs-430-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-430-dark.png) | 430/430 |
| start/elevenlabs/index.html | 1280 | [start-elevenlabs-1280.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-1280.png) | [start-elevenlabs-1280-dark.png](D:/Gyzor/systemsnotluck-links/_preview/start-elevenlabs-1280-dark.png) | 1280/1280 |
| templates/index.html | 360 | [templates-360.png](D:/Gyzor/systemsnotluck-links/_preview/templates-360.png) | [templates-360-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-360-dark.png) | 360/360 |
| templates/index.html | 390 | [templates-390.png](D:/Gyzor/systemsnotluck-links/_preview/templates-390.png) | [templates-390-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-390-dark.png) | 390/390 |
| templates/index.html | 430 | [templates-430.png](D:/Gyzor/systemsnotluck-links/_preview/templates-430.png) | [templates-430-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-430-dark.png) | 430/430 |
| templates/index.html | 1280 | [templates-1280.png](D:/Gyzor/systemsnotluck-links/_preview/templates-1280.png) | [templates-1280-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-1280-dark.png) | 1280/1280 |
| templates/ghl-missed-call-textback/index.html | 360 | [templates-ghl-missed-call-textback-360.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-360.png) | [templates-ghl-missed-call-textback-360-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-360-dark.png) | 360/360 |
| templates/ghl-missed-call-textback/index.html | 390 | [templates-ghl-missed-call-textback-390.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-390.png) | [templates-ghl-missed-call-textback-390-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-390-dark.png) | 390/390 |
| templates/ghl-missed-call-textback/index.html | 430 | [templates-ghl-missed-call-textback-430.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-430.png) | [templates-ghl-missed-call-textback-430-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-430-dark.png) | 430/430 |
| templates/ghl-missed-call-textback/index.html | 1280 | [templates-ghl-missed-call-textback-1280.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-1280.png) | [templates-ghl-missed-call-textback-1280-dark.png](D:/Gyzor/systemsnotluck-links/_preview/templates-ghl-missed-call-textback-1280-dark.png) | 1280/1280 |

```powershell
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=360,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\index-360.png file:///D:/Gyzor/systemsnotluck-links/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=390,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\index-390.png file:///D:/Gyzor/systemsnotluck-links/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=430,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\index-430.png file:///D:/Gyzor/systemsnotluck-links/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=1280,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\index-1280.png file:///D:/Gyzor/systemsnotluck-links/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=360,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-ghl-360.png file:///D:/Gyzor/systemsnotluck-links/start/ghl/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=390,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-ghl-390.png file:///D:/Gyzor/systemsnotluck-links/start/ghl/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=430,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-ghl-430.png file:///D:/Gyzor/systemsnotluck-links/start/ghl/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=1280,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-ghl-1280.png file:///D:/Gyzor/systemsnotluck-links/start/ghl/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=360,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-n8n-360.png file:///D:/Gyzor/systemsnotluck-links/start/n8n/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=390,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-n8n-390.png file:///D:/Gyzor/systemsnotluck-links/start/n8n/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=430,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-n8n-430.png file:///D:/Gyzor/systemsnotluck-links/start/n8n/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=1280,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-n8n-1280.png file:///D:/Gyzor/systemsnotluck-links/start/n8n/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=360,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-elevenlabs-360.png file:///D:/Gyzor/systemsnotluck-links/start/elevenlabs/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=390,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-elevenlabs-390.png file:///D:/Gyzor/systemsnotluck-links/start/elevenlabs/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=430,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-elevenlabs-430.png file:///D:/Gyzor/systemsnotluck-links/start/elevenlabs/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=1280,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\start-elevenlabs-1280.png file:///D:/Gyzor/systemsnotluck-links/start/elevenlabs/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=360,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-360.png file:///D:/Gyzor/systemsnotluck-links/templates/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=390,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-390.png file:///D:/Gyzor/systemsnotluck-links/templates/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=430,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-430.png file:///D:/Gyzor/systemsnotluck-links/templates/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=1280,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-1280.png file:///D:/Gyzor/systemsnotluck-links/templates/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=360,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-ghl-missed-call-textback-360.png file:///D:/Gyzor/systemsnotluck-links/templates/ghl-missed-call-textback/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=390,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-ghl-missed-call-textback-390.png file:///D:/Gyzor/systemsnotluck-links/templates/ghl-missed-call-textback/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=430,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-ghl-missed-call-textback-430.png file:///D:/Gyzor/systemsnotluck-links/templates/ghl-missed-call-textback/index.html
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\chrome-profile --window-size=1280,2400 --virtual-time-budget=2000 --screenshot=D:\Gyzor\systemsnotluck-links\_preview\templates-ghl-missed-call-textback-1280.png file:///D:/Gyzor/systemsnotluck-links/templates/ghl-missed-call-textback/index.html
```

The debugging-pipe process uses this exact executable and argument list (see `scripts/chrome-pipe.mjs`):

```text
C:/Program Files/Google/Chrome/Application/chrome.exe --headless=new --disable-gpu --no-sandbox --disable-gpu-sandbox --hide-scrollbars --no-first-run --no-default-browser-check --remote-debugging-pipe --user-data-dir=D:\Gyzor\systemsnotluck-links\_preview\pipe-profile
```

## Additional preparation and inspection commands

These commands explain the environment checks and local asset preparation. `rg` was attempted first but is not installed; PowerShell file enumeration was used after that. Initial shell startup attempts failed with Windows CreateProcessWithLogonW error 1056 before running. The first plain Chrome attempt failed to initialize its GPU sandbox; the working launches above include `--no-sandbox --disable-gpu-sandbox`, use a repository-local temporary profile, and never use the personal Chrome profile.

```powershell
Get-Location
Get-ChildItem -Recurse -Force -File | Where-Object { $_.FullName -notmatch '\\.git\\' } | Select-Object FullName,Length
Get-ChildItem -Recurse -File -Path start,templates,assets | Select-Object FullName,Length
Get-ChildItem -Recurse -File -Filter AGENTS.md | Select-Object FullName
Get-Content -Raw -LiteralPath 'index.html'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'start/ghl/index.html','start/n8n/index.html','start/elevenlabs/index.html','D:/Gyzor/brain/gyzor-marketing/AFFILIATE-LINKS.md'
Get-Content -Raw -LiteralPath 'start/ghl/index.html','start/n8n/index.html','start/elevenlabs/index.html','templates/index.html','templates/ghl-missed-call-textback/index.html'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'templates/build.js','templates/md2html.js'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'templates/_readme-html.json'
Get-Content -LiteralPath '.gitignore' -ErrorAction SilentlyContinue
Get-Command node,python,agent-browser -ErrorAction SilentlyContinue | Select-Object Name,Source
Get-ChildItem -LiteralPath 'C:/Users/garre/AppData/Roaming/npm' -Filter '*browser*' -ErrorAction SilentlyContinue | Select-Object Name,FullName
New-Item -ItemType Directory -Force -Path '_preview','scripts' | Out-Null
Copy-Item -LiteralPath 'index.html' -Destination '_preview/original-index.html'
Copy-Item -LiteralPath 'start/elevenlabs/index.html' -Destination '_preview/original-elevenlabs.html'
Get-ChildItem -Path 'D:/Gyzor' -Recurse -Filter '*archivo*' -File -ErrorAction SilentlyContinue | Select-Object FullName,Length
Get-ChildItem -Path 'C:/Windows/Fonts' -Filter '*archivo*' -File -ErrorAction SilentlyContinue | Select-Object FullName,Length
Get-ChildItem -Path 'D:/Gyzor/gyzor-agency/.next/dev/static/chunks' -Filter '*archivo*css' -File | ForEach-Object { Get-Content -Raw -LiteralPath $_.FullName }
Get-ChildItem -Path 'D:/Gyzor/gyzor-agency/.next/dev/static/media' -Filter '*.woff2' -File | Select-Object Name,Length
Copy-Item -LiteralPath 'D:/Gyzor/gyzor-agency/.next/dev/static/media/75affa71d1e2f6a7-s.p.51cde8ff.woff2' -Destination 'assets/archivo-latin.woff2'
```

The original HTML was saved before editing with this Node snippet, invoked by `@' ... '@ | node` in PowerShell:

```javascript
const fs=require('fs');
const paths=['index.html','start/ghl/index.html','start/n8n/index.html','start/elevenlabs/index.html','templates/index.html','templates/ghl-missed-call-textback/index.html'];
const baseline=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(p,'utf8')]));
fs.writeFileSync('_preview/baseline.json',JSON.stringify(baseline,null,2));
```

An inline Python availability probe found Pillow, but not Playwright, websocket, or fontTools. No packages were installed. Pillow created the review contact sheets and reduced desktop review images from the real Chrome PNGs; it did not generate or alter the website's imagery.

The reproducibility check was invoked by `@' ... '@ | node`:

```javascript
const fs=require('fs');const crypto=require('crypto');const cp=require('child_process');
const files=Object.keys(JSON.parse(fs.readFileSync('scripts/source-contract.json','utf8')).pages);
const before=files.map(p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'));
cp.execFileSync(process.execPath,['templates/build.js'],{stdio:'inherit'});
const after=files.map(p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'));
if(JSON.stringify(before)!==JSON.stringify(after))throw new Error('Build is not reproducible');
console.log('Existing templates/build.js command reproduces all six verified pages byte-for-byte.');
```

## Local commit commands

```powershell
if ((git branch --show-current) -ne 'funnel-v1') { throw 'Wrong branch' }
if ((git rev-parse main) -ne '71e73dbd20759730537b28e336c87aff7dc47c96') { throw 'Main changed' }
git add -- .gitignore FUNNEL-V1-RECEIPTS.md index.html start/ghl/index.html start/n8n/index.html start/elevenlabs/index.html templates/index.html templates/ghl-missed-call-textback/index.html templates/build.js assets/archivo-latin.woff2 assets/archivo-LICENSE.txt scripts/build-funnel.mjs scripts/funnel.css scripts/chrome-pipe.mjs scripts/verify-funnel.mjs scripts/source-contract.json
git diff --cached --check
git diff --cached --stat
git diff --cached --name-only
git commit -m "Rebuild Systems Not Luck as a mobile-first setup-guide funnel"
git rev-parse HEAD
git status --short --branch
git rev-parse main
git show --stat --oneline HEAD
git ls-files _preview
```
