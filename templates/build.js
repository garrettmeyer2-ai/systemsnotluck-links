// Build templates/index.html by rendering both READMEs to plain HTML
// (via md2html.js output) and injecting them into a page shell that
// matches the site's design system. No external libs, build-time only.
const fs = require('fs');
const path = require('path');

const readmeHtml = JSON.parse(fs.readFileSync(path.join(__dirname, '_readme-html.json'), 'utf8'));

// Canonical GoHighLevel snapshot share link: fp_ref=1pdnbf is Garrett's real
// GHL affiliate handle (confirmed from GHL's own 8/11 reward email), share=
// is the Missed-Call Text-Back snapshot itself (id 8SAujyUi49Q9xwVWTUYJ).
const GHL_SNAPSHOT_LINK = 'https://affiliates.gohighlevel.com/?fp_ref=1pdnbf&share=FcJmUrl3NwrHngClZg4G';

const shellTop = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Free Templates — Systems Not Luck</title>
<meta name="description" content="Import-ready n8n workflow templates from the videos: a workflow.json, a README with the 5-step setup, and a sample payload to test with.">
<meta name="robots" content="noindex">
<style>
:root{
  --c-pale:#E9ECEC; --c-mist:#C9D2D4; --c-steel:#8C9A9E; --c-ink:#11171B;
  --c-surface:#FFFFFF; --radius:4px; --ease:160ms ease-out;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--c-ink);color:var(--c-pale);font-family:'Archivo',system-ui,sans-serif;line-height:1.6;min-height:100vh}
.wrap{max-width:640px;margin:0 auto;padding:48px 24px 96px}
.nav-back{display:inline-block;color:var(--c-steel);text-decoration:none;font-size:11px;letter-spacing:.12em;
  text-transform:uppercase;margin-bottom:40px;transition:all var(--ease)}
.nav-back:hover{color:var(--c-pale)}
.eyebrow{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--c-steel);margin-bottom:16px}
h1{font-size:26px;letter-spacing:.04em;line-height:1.16;font-weight:800;text-transform:uppercase;margin-bottom:16px}
.sub{color:var(--c-steel);font-size:14px;margin-bottom:48px}
.card{border:1px solid rgba(201,210,212,.18);border-radius:var(--radius);padding:24px;margin-bottom:24px;transition:all var(--ease)}
.card:hover{border-color:var(--c-steel);background:rgba(233,236,236,.03)}
.card .name{font-weight:700;font-size:16px;letter-spacing:.02em;margin-bottom:6px}
.card .what{color:var(--c-steel);font-size:13px;margin-bottom:16px}
.card .links{display:flex;gap:10px;flex-wrap:wrap}
.card a.dl{color:var(--c-pale);text-decoration:none;font-size:12px;letter-spacing:.08em;text-transform:uppercase;
  border:1px solid var(--c-steel);border-radius:var(--radius);padding:8px 14px;white-space:nowrap;transition:all var(--ease)}
.card a.dl:hover{border-color:var(--c-pale)}
.readme{margin-top:96px;border-top:1px solid rgba(201,210,212,.18);padding-top:32px}
.readme h2{font-size:20px;letter-spacing:.03em;font-weight:800;text-transform:none;margin-bottom:16px}
.readme h3{font-size:14px;letter-spacing:.05em;text-transform:uppercase;font-weight:700;margin:28px 0 12px;color:var(--c-pale)}
.readme h4{font-size:13px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;margin:20px 0 8px;color:var(--c-steel)}
.readme p{font-size:14px;color:var(--c-pale);margin-bottom:14px}
.readme ol,.readme ul{margin:0 0 14px 20px}
.readme li{font-size:14px;color:var(--c-pale);margin-bottom:8px}
.readme strong{color:#fff}
.readme code{background:rgba(233,236,236,.08);border:1px solid rgba(201,210,212,.18);border-radius:var(--radius);
  padding:1px 5px;font-size:12.5px;font-family:ui-monospace,Consolas,monospace}
.readme hr{border:none;border-top:1px solid rgba(201,210,212,.18);margin:24px 0}
footer{margin-top:64px;text-align:center;color:var(--c-steel);font-size:11px;letter-spacing:.1em;text-transform:uppercase}
</style>
</head>
<body>
<div class="wrap">
  <a class="nav-back" href="/systemsnotluck-links/">&larr; Systems Not Luck</a>
  <div class="eyebrow">Free templates</div>
  <h1>The Template Vault</h1>
  <p class="sub">Import-ready n8n workflows from the videos. Each one is a workflow.json you drop into n8n, a README with the 5-step setup, and a sample payload to test with before you go live.</p>

  <div class="card">
    <div class="name">Website Form to GHL Lead Sync</div>
    <div class="what">Catches a website form submission, tags the lead by what they asked for, and puts them straight into GoHighLevel. No Zapier, no manual entry.</div>
    <div class="links">
      <a class="dl" href="n8n-form-to-crm.zip">Get the file (.zip)</a>
    </div>
  </div>

  <div class="card">
    <div class="name">AI Call-to-CRM: Sales Call to GHL</div>
    <div class="what">Turns a Fathom call recording into a written CRM note, a sentiment tag, and a next step in GoHighLevel, automatically.</div>
    <div class="links">
      <a class="dl" href="n8n-call-to-crm.zip">Get the file (.zip)</a>
    </div>
  </div>

  <div class="card">
    <div class="name">Missed-Call Text-Back (GoHighLevel snapshot)</div>
    <div class="what">A missed call gets a text back within seconds and a new opportunity lands in your Sales pipeline. Ships as a GoHighLevel snapshot: one click loads the whole build into your own account.</div>
    <div class="links">
      <a class="dl" href="${GHL_SNAPSHOT_LINK}" target="_blank" rel="noopener">Install in one click</a>
      <a class="dl" href="ghl-missed-call-textback/">Read the setup</a>
    </div>
  </div>

  <p class="sub" style="margin-top:16px">Start with the form sync, it's simpler and has no AI cost. Once that's landing leads in GHL on its own, add the call-to-CRM template so your sales calls get the same treatment. The GoHighLevel snapshot is its own build, install it any time.</p>
`;

const shellBottom = `
  <footer>@systemsnotluck &middot; Systems, not luck</footer>
</div>
</body>
</html>
`;

const readmeSection = (title, key) => `
  <div class="readme">
    ${readmeHtml[key]}
  </div>
`;

const out = shellTop
  + readmeSection('Website Form to GHL Lead Sync', 'n8n-form-to-crm')
  + readmeSection('AI Call-to-CRM: Sales Call to GHL', 'n8n-call-to-crm')
  + readmeSection('Missed-Call Text-Back (GoHighLevel snapshot)', 'ghl-missed-call-textback')
  + shellBottom;

fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log('Wrote templates/index.html');

// Individual page for the GHL snapshot template, at templates/ghl-missed-call-textback/,
// so the vault card's "Read the setup" link resolves to a real page on GitHub Pages
// (no directory listing there).
const singleTop = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Missed-Call Text-Back Snapshot — Systems Not Luck</title>
<meta name="description" content="A GoHighLevel snapshot that texts back a missed call in seconds and drops the lead into your Sales pipeline. One-click install into your own account.">
<meta name="robots" content="noindex">
<style>
:root{
  --c-pale:#E9ECEC; --c-mist:#C9D2D4; --c-steel:#8C9A9E; --c-ink:#11171B;
  --c-surface:#FFFFFF; --radius:4px; --ease:160ms ease-out;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--c-ink);color:var(--c-pale);font-family:'Archivo',system-ui,sans-serif;line-height:1.6;min-height:100vh}
.wrap{max-width:640px;margin:0 auto;padding:48px 24px 96px}
.nav-back{display:inline-block;color:var(--c-steel);text-decoration:none;font-size:11px;letter-spacing:.12em;
  text-transform:uppercase;margin-bottom:40px;transition:all var(--ease)}
.nav-back:hover{color:var(--c-pale)}
.eyebrow{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--c-steel);margin-bottom:16px}
h1{font-size:26px;letter-spacing:.04em;line-height:1.16;font-weight:800;text-transform:uppercase;margin-bottom:16px}
.btn{display:block;width:100%;padding:18px 24px;margin:24px 0 48px;background:var(--c-pale);color:var(--c-ink);
  border:1px solid var(--c-pale);border-radius:var(--radius);text-decoration:none;text-align:center;
  font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:13px;transition:all var(--ease)}
.btn:hover{background:#fff;border-color:#fff}
.readme h2{font-size:20px;letter-spacing:.03em;font-weight:800;text-transform:none;margin-bottom:16px}
.readme h3{font-size:14px;letter-spacing:.05em;text-transform:uppercase;font-weight:700;margin:28px 0 12px;color:var(--c-pale)}
.readme h4{font-size:13px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;margin:20px 0 8px;color:var(--c-steel)}
.readme p{font-size:14px;color:var(--c-pale);margin-bottom:14px}
.readme ol,.readme ul{margin:0 0 14px 20px}
.readme li{font-size:14px;color:var(--c-pale);margin-bottom:8px}
.readme strong{color:#fff}
.readme code{background:rgba(233,236,236,.08);border:1px solid rgba(201,210,212,.18);border-radius:var(--radius);
  padding:1px 5px;font-size:12.5px;font-family:ui-monospace,Consolas,monospace}
.readme hr{border:none;border-top:1px solid rgba(201,210,212,.18);margin:24px 0}
footer{margin-top:64px;text-align:center;color:var(--c-steel);font-size:11px;letter-spacing:.1em;text-transform:uppercase}
</style>
</head>
<body>
<div class="wrap">
  <a class="nav-back" href="../">&larr; Free Templates</a>
  <div class="eyebrow">GoHighLevel snapshot</div>
  <h1>Missed-Call Text-Back</h1>
  <a class="btn" href="${GHL_SNAPSHOT_LINK}" target="_blank" rel="noopener">Install in one click</a>
  <div class="readme">
    ${readmeHtml['ghl-missed-call-textback']}
  </div>
`;

const singleBottom = `
  <footer>@systemsnotluck &middot; Systems, not luck</footer>
</div>
</body>
</html>
`;

const singleDir = path.join(__dirname, 'ghl-missed-call-textback');
if (!fs.existsSync(singleDir)) fs.mkdirSync(singleDir, { recursive: true });
fs.writeFileSync(path.join(singleDir, 'index.html'), singleTop + singleBottom);
console.log('Wrote templates/ghl-missed-call-textback/index.html');
