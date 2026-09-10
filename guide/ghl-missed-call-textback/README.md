# Free Setup Guide: Missed-Call Text-Back in GoHighLevel

## The promise

Set this up once and every missed call at your business gets a text back within seconds, plus a
card on your pipeline so the lead never gets lost. Twenty minutes, no code.

## Who this is for

You run a service business (trades, salon, dental, anything where the phone is the front door) and
you know some calls go unanswered because you're on a job, with a client, or asleep. You don't need
to fix that today. You need the phone to answer for you when it happens.

## What you need

- A HighLevel account, any plan. This build works the same on all of them.
- A phone number connected inside HighLevel, either one you already have forwarded in or a new
  number HighLevel provisions when you sign up.
- A2P 10DLC registration for your number if you're texting US phones. This is a carrier requirement,
  not a HighLevel one. Register it under Settings > Phone System > Trust Center > A2P Messaging
  (SMS) > Brand & Campaigns. This applies whether you text from a HighLevel-provisioned number or
  your own connected Twilio number, though if you bring your own Twilio account you register
  through Twilio's console instead. Brand approval is often quick. Campaign approval commonly takes
  about a week and can run longer when carriers are backed up, so register before you need it, not
  the week you need it. Without it, texts to US consumer phones can get filtered or blocked even
  though the workflow ran fine.
- Twenty minutes.

## The build

1. Log into HighLevel and go to **Automation > Workflows**, then click **+ New Workflow**. Start
   from a blank canvas.
2. Click **Add New Workflow Trigger**, search for **Missed Call**, and select it. Leave the default
   settings alone: they're already set to catch any missed call on any connected number. Click
   **Save**.
3. Click the **+** under the trigger to add an action. Choose **SMS**. This is the text that fires
   the second the trigger does.
4. Type your message (copy below), confirm the **Send-From** field defaults to the same number that
   took the missed call, and click **Save**.
5. Click **+** again and add a second action: **Create/Update Opportunity**. This is the step most
   people skip, and it's the one that keeps the lead from disappearing. Pick your pipeline (Sales
   works if you haven't renamed it) and the stage (New Lead). Name the opportunity something you'll
   recognize later, for example `{{contact.name}} - Missed Call`. Click **Save**.
6. Look at the top right of the workflow builder. There's a toggle that says **Draft**. A draft
   workflow looks completely finished and will never fire. Click it and flip it to **Published**.

That's three nodes and one toggle. Missed call, text goes out, lead lands on your board, and none of
it depends on you remembering anything.

## The text-back message

Keep it short. People want to know a real business is on the other end, not a script.

**Trades (plumbing, HVAC, electrical):**
> Sorry we missed your call! This is [Business Name], we're likely on a job right now. Reply here
> with what's going on and we'll get back to you fast, or call us back at [number] if it's urgent.

**Salon or dental:**
> Hi! Sorry we missed you at [Business Name]. We're probably with a client right now. Text us what
> you need and we'll follow up to get you booked, or call us back at [number].

## A business-hours rule

You don't want a 2am missed call answered with a message that implies someone's standing by right
now. The clean fix that needs no extra workflow step is to write the message so it's true at any
hour: "we'll follow up during business hours" instead of "we'll call you right back." If you want HighLevel to hold the send until business hours, use the Time Window setting on the
workflow's Settings tab (the gear icon, not a canvas node): set a start time, end time, and included
days. It delays the same message rather than sending different wording. If you want different copy
outside business hours, build an If/Else branch with a "Current Time Is Between" condition before
the SMS action. There is no built-in node for that.

## Test it (three steps)

1. Call your HighLevel number from a phone and let it go unanswered, or hang up before it connects.
2. Check that same phone for the text-back reply. It should land within seconds.
3. Open **Opportunities > Sales pipeline > New Lead** in HighLevel and confirm a new card appeared,
   named after the caller.

## What to do when the reply comes in

The text-back gets the lead to respond. What you say back closes the gap. A simple three-message
script for when someone replies:

**Message 1 (as soon as you see the reply):** "Thanks for the reply! What's going on, and is this
something we can get out to you this week?"

**Message 2 (once you know the job):** "Got it. I've got [day/time] and [day/time] open, does either
work, or is there a better time for you?"

**Message 3 (if they go quiet after booking interest):** "Just following up so this doesn't slip.
Want me to lock in [time]?"

You can send these by hand or build them into a follow-up sequence once the basic build is running.

## Want it done for you

If you'd rather someone build this into your account instead of doing it yourself, see the rest of
the free builds and templates at the Systems Not Luck hub.

## Troubleshooting: five common misses

1. **The workflow is still in Draft.** This is the single most common reason people think it's
   broken. Check the toggle in the top right of the workflow builder.
2. **No number is attached to the SMS action's Send-From field**, or the number was never fully
   connected under Settings > Phone Numbers.
3. **A2P 10DLC isn't registered.** The workflow can run perfectly and the text still never lands on
   a US phone, because the carrier filtered it. Confirm registration status before you trust a live
   test.
4. **The call never reaches HighLevel as missed.** This mainly bites you if calls skip HighLevel
   entirely, for example if a HighLevel number forwards out to your cell phone. Forwarding your
   existing business line in to a HighLevel number should ring the HighLevel number normally and let
   the trigger fire, but HighLevel does not document this directly, so confirm it with the live test
   call above before you trust it on your setup.
5. **The Create/Update Opportunity action points at the wrong pipeline or stage**, or the name field
   was left blank, so leads land somewhere you're not looking or pile up unlabeled.

Systems Not Luck (Gyzor AI LLC) is an independent affiliate of HighLevel, not HighLevel itself. This
guide reflects our own use of the tool, and some links elsewhere on this page are affiliate links.
