---
title: "Search Console Now Shows AI Clicks: How to Read Your AI CTR"
seoTitle: "AI Clicks in Search Console: How to Read Your AI CTR"
description: "Search Console now shows clicks and CTR from AI Overviews and AI Mode. Learn how to read your AI CTR, what a 1% rate means and which dates to leave out."
subtitle: "A real 1% AI CTR from a dental clinic, what the page breakdown showed, and what other SEOs asked about it."
date: 2026-12-09
category: "AI Search"
image: ./images/search-console-ai-clicks/search-console-ai-clicks.webp
imageAlt: "Search Console Generative AI features report showing 118 AI clicks, 11.6K impressions and 1% average CTR"
takeaways:
  - "Since December 1, 2026, Search Console's Generative AI features report shows clicks and CTR from AI Overviews and AI Mode, not just impressions."
  - "Google says half of sites with daily AI impressions get a better CTR from AI features than from Search overall. The other half don't, so check your own numbers."
  - "The report has no queries and no position, and it counts AI Overviews and AI Mode together. Read it page by page."
  - "Leave November 9 to 11, 2026 out of any comparison. A logging error undercounted AI impressions on those dates."
  - "AI Overviews start from pages that already rank, so your normal SEO work still feeds your AI visibility."
faqs:
  - q: "Can I see AI Overview clicks in Google Search Console?"
    a: "Yes. Since December 1, 2026, the Generative AI features report under Performance shows clicks, impressions and average CTR from AI Overviews and AI Mode. You can break the numbers down by page, country, device and date."
  - q: "Can I split AI Overviews from AI Mode in the report?"
    a: "No. The report counts AI Overviews and AI Mode together, and there's no filter to separate them yet."
  - q: "Does the AI report show which searches people used?"
    a: "No. It shows pages, not queries, and it has no position data. The closest fair test is page level: compare a page's AI CTR with its own CTR in the main Performance report for the same dates."
  - q: "Is a 1% AI CTR bad?"
    a: "Not on its own. It depends on which pages get the AI impressions. Pages that AI answers fully, like how-to guides, tend to get fewer clicks. Pages people visit when they're ready to act, like pricing pages, can get much more. Look at the page breakdown before you judge the average."
  - q: "Does a page have to rank first to show up in AI Overviews?"
    a: "Google doesn't say it has to rank first. Google says AI Overviews start with snippets from pages that rank for the search, and the model can also run related searches to find pages that answer other parts of the question. The page must be indexed and able to show a snippet."
  - q: "Why did my AI impressions drop from November 9 to 11, 2026?"
    a: "Google confirmed a logging error that lowered impressions in the Generative AI performance report for those dates. It affected the report only, not how your site actually showed up in AI features. Leave those days out when you compare periods."
---

Yes, you can now see AI clicks in Google Search Console. Since December 1, 2026, the Generative AI features report shows clicks and click-through rate (CTR) from AI Overviews and AI Mode, not just impressions.

I shared a first look on LinkedIn using a real report from a dental clinic client. The post passed 12,000 impressions and 70 comments, and the questions in the comments were as useful as the post. This guide puts the numbers, the answers and the best ideas from that thread in one place.

## What changed in Search Console

Before December 1, 2026, the Generative AI features report only showed **impressions**: how often links to your site appeared in AI Overviews and AI Mode. Now it shows clicks and CTR too. Here's what changed, and what's still missing:

| What you can see | Before Dec 1, 2026 | Now |
|---|---|---|
| Impressions | Yes | Yes |
| Clicks | No | **Yes** |
| Average CTR | No | **Yes** |
| Break down by page, country, device and date | Yes | Yes |
| Queries (what people searched) | No | No |
| Position (ranking data) | No | No |
| AI Overviews and AI Mode shown separately | No | No |

What the three numbers mean:

- **Clicks:** how many times someone clicked through to your site from an AI feature on Google Search.
- **Impressions:** how many times links to your site were shown in an AI feature.
- **Average CTR:** clicks divided by impressions.

Google also announced **AI query groups** and an **AI impression share** metric in Search Console Insights. Those are rolling out to some sites first, so you may not see them yet.

Read Google's [Search Central announcement](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) for the full details.

## Google's 50% stat, and why you shouldn't assume you're in it

Google shared one headline number with the launch: among sites that get daily impressions in its AI features, "50% see a higher click-through rate from those features than from Search overall," as [quoted by Search Engine Roundtable](https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html).

That sounds great. But it also means the other half of those sites see the same CTR or a lower one. Google's average tells you nothing about your own site. Check your own numbers before you decide anything.

## A real example: 1% AI CTR for a dental clinic

Here's the report from the dental clinic account I shared on LinkedIn. It covers the last 3 months, with the search type set to Web (text).

<img src="/images/blog/search-console-ai-clicks/generative-ai-features-report-ai-clicks.webp" width="1845" height="1101" alt="Search Console Generative AI features report for a dental clinic showing 118 total AI clicks, 11.6K total impressions and 1% average CTR over 3 months, with daily clicks and impressions charted" loading="lazy" decoding="async">

- **Total AI clicks:** 118
- **Total AI impressions:** 11.6K
- **Average AI CTR:** 1%

On its own, 1% looks low. The page breakdown, which wasn't in the screenshot, shows what's pulling it down:

- **Homepage:** brings in about half of the AI clicks, at around 3% CTR.
- **Pricing pages:** get few impressions but the best CTR, 6 to 10%.
- **Informational blog posts:** get plenty of impressions and almost no clicks.

I can't draw a firm conclusion yet. A commenter asked whether AI Mode or AI Overviews was behind the low CTR, but the report can't split them. My hunch is that it's less about AI Mode vs. AI Overviews and more about page type. When the answer is right there in the AI response, people don't need to click.

The pricing page number got the most attention in the comments. As one commenter put it, a 6 to 10% CTR says people click when they're already close to deciding.

Other early checks found similar gaps. StudioHawk [looked at 30 websites](https://studiohawk.com.au/blog/google-search-console-ai-click-data) and found a median AI CTR of 1.7%. Search Engine Journal reported [a 10-site check](https://www.searchenginejournal.com/seo-pulse-google-ai-click-data-how-it-picks-sources/600184/) that found 2.7% AI CTR against 7.1% for regular web search. So 1% is low, but it isn't strange.

## Leave November 9 to 11 out of any comparison

Google confirmed a logging error in this report. In its words: "A logging error caused a decrease in impressions on the Generative AI performance report in Search for data from November 9 - November 11, 2026. This issue affects data logging only." ([Search Engine Land](https://searchengineland.com/google-search-console-performance-report-data-bug-nov-9-11-501899) has the full note.)

That bug only changed what the report counted. It didn't change how your site actually showed up. But a short bad stretch can make a report look broken, so:

- Mark November 9 to 11 in your reports.
- Compare full weeks that don't include those dates.
- Treat the first months of click data as a **baseline**, not a trend. The click data only arrived in the report on December 1, so give it time before you call anything a pattern.

## How to read your own AI CTR, step by step

1. **Open the report.** In Search Console, go to **Performance** and open the **Generative AI features** report. Set the date range to 3 months and the search type to Web (text).
2. **Write down your three totals.** Note your AI clicks, impressions and average CTR. If the range includes November 9 to 11, keep that in mind.
3. **Open the Pages tab.** Sort by impressions, then by clicks. This shows which pages carry your average up and which pull it down.
4. **Compare each page with itself.** The fairer test is to compare a page's AI CTR with its own CTR in the main Performance report for the same dates. Because the AI report has no queries, you can't match search intent query by query. Page level is the closest you can get.
5. **Group pages by type.** Put your homepage, service pages, pricing page and blog posts or guides in separate groups. Guides and how-tos act very differently from service pages, so one average hides a lot.
6. **Check what happens after the click.** Search Console stops at the click, and GA4 doesn't separate these visits from regular Google organic traffic. My workaround: take the pages that get AI clicks in Search Console, then check their conversions in GA4. It's not perfect, but it's a start.

Not set up yet? Here's [how to set up Google Search Console](/blog/how-to-set-up-google-search-console/) and [how to track AI search traffic](/blog/how-to-track-ai-search-traffic/) across GA4 and Search Console.

> **For local businesses:** several local SEOs in the thread said they'd compare AI clicks with the calls and bookings their Google Business Profile brings in. They'd also look for service pages that get AI impressions but no clicks, since those are the pages to fix first.

## What a low AI CTR means, and what it doesn't

A low AI CTR usually means people got what they needed from the AI answer. I see it in my own searches too. When an AI Overview answers my question properly, I don't need to click.

That's why the clicks you do get matter more. Someone who reads an AI answer and still clicks to your pricing page is already far along. Fewer clicks, but often with real intent behind them.

So a low average doesn't mean your AI visibility is worthless. It means you need the page breakdown to see where the value is.

## How AI Overviews pick which pages to link

In November 2026, Google published a page called "Attribution and factuality in Search generative AI features" that explains how its AI features choose links ([Search Engine Roundtable has a summary](https://www.seroundtable.com/google-ai-overviews-ai-mode-link-selection-42617.html)). In short:

- **It starts with pages that already rank.** For an AI Overview, Google checks the ranked results for the search and passes snippets from those pages to the model.
- **It can run related searches.** The model may run more searches, which Google calls query fan-out, to find pages that answer other parts of the question.
- **It links pages that back up the answer.** A page must be indexed and able to show a snippet to appear as a link.

This means your rankings still feed your AI visibility. "Showing up in AI Overviews" isn't a separate project from SEO. It's the same work.

Google's [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) also has a simple tip: keep important information accurate and up to date. Check your pages for errors and update them when things change.

One more idea from the comments that's worth trying: on pages that already rank, answer the most likely follow-up question in one clear, short passage. That gives the model a clean answer to quote. For more on this, see [how to show up in Google AI Overviews](/blog/how-to-show-up-in-google-ai-overviews/).

## What I'm doing next

- Segmenting AI clicks by page type for each client, starting with guides vs. service and pricing pages.
- Comparing each page's AI CTR with its own web CTR for the same dates.
- Checking conversions in GA4 for the pages that get AI clicks.
- Keeping November 9 to 11 out of every comparison.

What are your AI CTR numbers showing so far? If you'd like a second pair of eyes on your report, take a look at my [AI search visibility service](/services/ai-search-visibility/).
