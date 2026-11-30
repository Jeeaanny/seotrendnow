# GBP post log

The weekly GBP scheduled task reads this file. If the coming Wednesday already has a row, that week is done: skip it.
Otherwise pick the next topic. Rotation order after the planned rows: blog tip -> case study -> service spotlight -> offer -> (repeat).
Timely topics (a confirmed Google update, a holiday, a new Google feature) can replace the rotation for a week.
Post rules: 50 to 100 words, no links in the text. The link goes on the button.

How posts publish (since 2026-11-30): the Zapier workflow "Weekly GBP Post With Button"
(https://zapier.com/workflow/01a22a0f-0665-7ccb-8f53-9f50ae3aca31) runs every Wednesday 11:00 PM Singapore time.
It reads public/gbp/queue.json (live at https://seotrendnow.online/gbp/queue.json) and publishes the entry whose
"date" matches, with the photo and a button (LEARN_MORE by default, BOOK for /contact/). No matching entry = no post that week.
To add a post: add a row here, add the entry to queue.json, add the 1080x1080 JPG to public/gbp/, then commit and push.
Metricool is no longer used for GBP posts. The old December posts there are drafts only.

| Week of (Wed) | Topic type | Subject | Button link | Image | Status |
|---|---|---|---|---|---|
| 2026-11-25 | timely: core update | November 2026 core update: how to check your rankings | https://seotrendnow.online/blog/how-to-set-up-google-search-console/ | /gbp/gbp-2026-11-25-core-update.jpg | published 2026-11-24 via Metricool (button added by hand) |
| 2026-12-02 | timely: holidays | Set holiday special hours on GBP | https://seotrendnow.online/services/local-seo/ | /gbp/gbp-2026-12-02-holiday-hours.jpg | queued in Zapier (queue.json) |
| 2026-12-09 | case study | Roofing contractor 29 to 98 top-3 map pack grid points | https://seotrendnow.online/results/roofing-contractor-map-pack-grid/ | /gbp/gbp-2026-12-09-roofing-map-pack.jpg | queued in Zapier (queue.json) |
| 2026-12-16 | blog tip | How to show up in Google AI Overviews and AI Mode | https://seotrendnow.online/blog/how-to-show-up-in-google-ai-overviews/ | /gbp/gbp-2026-12-16-ai-overviews.jpg | queued in Zapier (queue.json) |
| 2026-12-23 | blog tip | Year-end NAP consistency check | https://seotrendnow.online/blog/nap-consistency-local-seo/ | /gbp/gbp-2026-12-23-nap-check.jpg | queued in Zapier (queue.json) |
| 2026-12-30 | offer | Free strategy call: plan more calls for 2027 | https://seotrendnow.online/contact/ | /gbp/gbp-2026-12-30-plan-2027.jpg | queued in Zapier (queue.json) |
