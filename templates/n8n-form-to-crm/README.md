# Website Form → GHL Lead Sync

Catches a website form submission, figures out what the person is asking
for, and drops them into GoHighLevel already tagged by intent. No Zapier, no
manual entry, no lead sitting in an inbox.

## What it does

1. A webhook catches the POST from your form (name, email, phone, service,
   message).
2. A code node splits the name into first and last, and tags the lead based
   on what they picked in the service field: `quote-request`, `support`, or
   `tire-kicker` for anything else.
3. The lead gets upserted into GHL as a contact.
4. The tag gets added to that contact.

## Quickstart

**1. Import the workflow**
In n8n, go to Workflows, click the arrow next to New Workflow, choose Import
from File, and pick `workflow.json`.

**2. Create your credential**
This workflow calls the GHL API directly with a generic Header Auth
credential (not the built-in GHL node type). Go to Credentials, New, Header
Auth. Header name `Authorization`, value `Bearer YOUR_PRIVATE_INTEGRATION_TOKEN`.
The `Version: 2021-07-28` header is already built into the HTTP nodes, you
don't need to add it. Open both `GHL:` nodes after import and attach this
credential to each (n8n won't carry it over automatically).

**3. Set your location id**
Open the **GHL: Upsert Contact** node and find `locationId: 'YOUR_LOCATION_ID'`
in the JSON body. Replace `YOUR_LOCATION_ID` with your actual GHL location id
(Settings → Business Info in GHL, or the id in your subaccount URL).

**4. Test with the sample payload**
Use `sample-payload.json` in this folder. Click the Webhook node, open the
test URL, and POST that file to it with curl or Postman. Check that a
contact shows up in GHL tagged `quote-request`.

**5. Activate**
Flip the workflow to Active. Point your actual website form at the
production webhook URL, not the `/webhook-test/` one you used to test.

## The one mistake everyone makes

Testing against the `/webhook-test/` URL, seeing it work, and then wiring
the live form to that same test URL. Test URLs only listen while you're
actively testing in the n8n editor. Once you activate the workflow, your form
needs to post to the `/webhook/` production URL instead, or every real
submission goes nowhere and you won't find out until a lead complains they
never heard back.

## What to build next

Add the `n8n-call-to-crm` template so your sales calls land in GHL with an
AI-written note and a sentiment tag the same way these form leads do. Between
the two, nothing has to be typed into GHL by hand.

---

The n8n and GoHighLevel links in the video are affiliate links. They don't
cost you anything extra. These are the only two tools actually used in this
build.
