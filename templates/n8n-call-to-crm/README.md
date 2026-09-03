# AI Call-to-CRM: Sales Call → GHL

Takes a Fathom call recording webhook, has Claude read the transcript and write
a real CRM note, then pushes that note, a sentiment tag, and the next step
straight into GoHighLevel. Nobody on your team types a call summary again.

## What it does

1. Fathom sends a "new meeting content ready" webhook when a call finishes.
2. A code node pulls out the title, the prospect's name and email, and the
   transcript.
3. Claude reads the transcript and returns a structured note, a next step,
   2 to 4 tags, and a sentiment (hot, warm, cold).
4. If there's a real external prospect on the call, the workflow upserts them
   into GHL, adds the tags, and drops the note on their contact record.
5. A Google Sheets logging step is included but turned off by default. See
   the note below before you turn it on.

## Quickstart

**1. Import the workflow**
In n8n, go to Workflows, click the arrow next to New Workflow, choose Import
from File, and pick `workflow.json`.

**2. Create your two credentials**
This workflow calls two APIs directly with generic Header Auth credentials
(not the built-in Anthropic or GHL node types), so the header name has to be
exact.

- **Anthropic**: Credentials, New, Header Auth. Name it whatever you want.
  Set the header name to `x-api-key` and the value to your Anthropic API key.
  Do not name the header `Authorization`, that's the mistake below.
- **GoHighLevel**: Credentials, New, Header Auth. Header name `Authorization`,
  value `Bearer YOUR_PRIVATE_INTEGRATION_TOKEN`. The `Version: 2021-07-28`
  header is already built into the HTTP nodes, you don't need to add it.

Then open the three `GHL:` nodes and the `AI: Analyze Call` node and attach
the matching credential to each (n8n won't carry it over automatically after
an import).

**3. Set your location id**
Open the **GHL: Upsert Contact** node and find `locationId: 'YOUR_LOCATION_ID'`
in the JSON body. Replace `YOUR_LOCATION_ID` with your actual GHL location id
(Settings → Business Info in GHL, or the id in your subaccount URL).

**4. Test with the sample payload**
Use `sample-payload.json` in this folder. Click the Fathom Webhook node,
open the test URL, and POST that file to it with curl or Postman (or use
n8n's "Test workflow" with pinned data). Check that a contact shows up in GHL
with a note and tags on it.

**5. Activate**
Flip the workflow to Active, then point your real Fathom webhook at the
production URL (not the `/webhook-test/` one you used to test).

## The one mistake everyone makes

Naming the Anthropic credential's header `Authorization` instead of
`x-api-key`. Anthropic's API doesn't use an Authorization header, it wants
the key in a header literally called `x-api-key`. Get this wrong and the AI
node fails with a 401 and nothing downstream fires.

**About the Google Sheets node**: it's in the workflow but disabled on
purpose. If you turn it on, you'll need to connect your own Google Sheets
credential and pick a real spreadsheet (the sheet id in the node is a
placeholder). It's a nice backup log but not required for the CRM part to
work.

## What to build next

Once calls are landing in GHL on their own, add the `n8n-form-to-crm`
template so your website leads sync in the same way, tagged by what they
asked for, no manual entry either direction.

---

The n8n and GoHighLevel links in the video are affiliate links. They don't
cost you anything extra. These are the only two tools actually used in this
build.
