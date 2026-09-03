// Build templates/index.html by rendering both READMEs to plain HTML
// (via md2html.js output) and injecting them into a page shell that
// matches the site's design system. No external libs, build-time only.
const fs = require('fs');
const path = require('path');

const readmeHtml = JSON.parse(fs.readFileSync(path.join(__dirname, '_readme-html.json'), 'utf8'));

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

  <p class="sub" style="margin-top:16px">Start with the form sync, it's simpler and has no AI cost. Once that's landing leads in GHL on its own, add the call-to-CRM template so your sales calls get the same treatment.</p>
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
  + shellBottom;

fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log('Wrote templates/index.html');
