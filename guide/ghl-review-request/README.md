# Free Setup Guide: Automatic Review Request in GoHighLevel


## The promise

Move a completed job's opportunity to Won. Wait 2 hours, then text a review link. Wait 3 days. If no review is recorded, send one polite nudge, then stop. You'll check how your account records reviews before enabling that nudge.

## Who this is for

You run a local service business and forget to ask for reviews after jobs. You want the request to follow the finished work without adding another call to your day.

## What you need

- A HighLevel account with Workflows and an SMS number.
- Customer permission for these texts. Keep opted-out contacts excluded.
- Approved A2P registration for a local number texting US recipients. Start at **Settings > Phone System > Trust Center**. See [HighLevel's registration guide](https://help.gohighlevel.com/support/solutions/articles/155000002380).
- Your Google review link and a pipeline where Won means the work is finished. If Won means a deposit or signed quote, fix that timing first.

## The build

1. Open **Automation > Workflows > Create Workflow > Start from Scratch**. Name it "Completed job review request."
2. Add **Opportunity Status Changed**. Set **In Pipeline** to your job pipeline and **Moved To Status** to **Won**. Save. Changing the opportunity's status triggers this build. Moving a card into a stage named Won may leave its status unchanged. See [HighLevel's trigger instructions](https://help.gohighlevel.com/support/solutions/articles/155000003252-workflow-trigger-opportunity-status-changed).
3. Click **+**, select **Wait**, then **A set period of time**. Enter **2 Hours** and save. HighLevel documents that option in its [Wait instructions](https://help.gohighlevel.com/support/solutions/articles/155000002470/). Older accounts may label the fixed delay Time Delay.
4. Add **Send SMS**. Paste the first message below. Set your business number once in workflow **Settings > Sender Details > From Number**. Do not assume each Send SMS action has its own sender picker.
5. Add another **Wait > A set period of time**, set to **3 Days**. Put it after the first SMS so the delay starts after that send.
6. Add **If/Else**. Set the condition to the contact's **Tags**, operator **Includes**, value `review-left`. Create that tag first. A tag is your chosen tracking method, not a built-in review detector.
7. End the branch where the tag is present. On the branch where it is absent, add the nudge SMS below. End immediately after it. Add no loop or further message.
8. In **Settings**, turn off **Allow Re-entry** and **Allow multiple Opportunities**. This keeps the starter build to one sequence per customer. Save as Draft, complete the tests below, then switch to **Publish** and save.

The review check needs care. HighLevel documents its **Review Received** trigger as contactless. You cannot assume it identifies the customer who left the review. See [HighLevel's review trigger guide](https://help.gohighlevel.com/support/solutions/articles/155000003873-how-to-setup-workflow-triggers-for-google-and-facebook-reviews).

HighLevel has no contact-level review condition today, so the workflow cannot tell on its own that this customer left a review. Check incoming reviews and apply the `review-left` tag yourself before the 3 days end. If you cannot maintain that check, keep the nudge disabled. A link click alone does not confirm a posted review.

## The review-request messages

Set **Reputation > Settings > Review Link** to your Google review destination. Do not rely on `{{reputation.review_link}}` inside a plain Send SMS action. It is documented for HighLevel's own Review Request templates and is not confirmed to resolve elsewhere. Paste your actual Google review URL into both messages below, or use HighLevel's native Review Request action instead of Send SMS if you want the dynamic link. See [HighLevel's review message instructions](https://help.gohighlevel.com/support/solutions/articles/48000980328).

Replace the bracketed names. Ask every eligible customer for an honest review.

**First request:**

> Hi [First Name], thanks for choosing [Business Name]. Would you leave an honest review of your experience? [your Google review link] Reply STOP to opt out.

**One nudge, 3 days later:**

> Hi [First Name], one last note from [Business Name]. If you'd like to leave a review, here's the link: [your Google review link] Thanks either way. Reply STOP to opt out.

Use these two SMS actions for this sequence. Check that another review workflow or Reputation retry schedule isn't sending extra requests.

## A business-hours rule

A job marked Won at 9pm would put the first request at 11pm. Set **Settings > Time Window** to daytime hours and confirm the workflow's **Timezone**. A send outside that window waits until the next allowed time, so delivery can be later than 2 hours. See [HighLevel's workflow settings](https://help.gohighlevel.com/support/solutions/articles/48001239875).

## Test it (three steps)

1. Use a test copy restricted to your own contact. Shorten both waits to 1 minute, publish that copy, and change your test opportunity from Open to Won. Check the first text and open its link.
2. Test without `review-left`. Confirm exactly one nudge arrives, then the contact finishes. With another test contact, apply the tag during the second wait. Confirm no nudge arrives.
3. Verify your review-matching process separately. Don't post a fake public review. Restore 2 hours and 3 days, check the sender and sending window, then publish the finished workflow.

## What to do when the reply comes in

If someone says they already reviewed, thank them and stop their reminder. If they raise a problem, answer it directly.

You can enable **Stop on Response** in workflow Settings to end this sequence when someone replies. A reply then replaces the planned nudge. It still does not prove they posted a review.

## Want it done for you

You can use the other free builds and templates at the Systems Not Luck hub alongside this guide. The setup stays free whether you use the affiliate link or already have an account.

## Troubleshooting: five common misses

1. **Still in Draft.** Save and publish after testing.
2. **Wrong trigger filter.** Check the pipeline and actual Won status.
3. **Text never arrives.** Check the sender, SMS delivery error, registration status, and contact's opt-out setting.
4. **Review link fails.** Open the delivered link. Replace an unresolved merge field with your real review URL.
5. **Nudge follows a review.** Check contact matching and when the tag appeared. Disable the nudge until suppression works. Also check for duplicate request workflows.

Systems Not Luck is an independent affiliate of HighLevel.
