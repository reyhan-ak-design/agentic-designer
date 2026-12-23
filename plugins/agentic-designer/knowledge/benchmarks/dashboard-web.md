# Benchmark — operations dashboards & admin (web) · 10 products, multiple screens each
Studied (Mobbin, web): **Stripe · Linear · Square · Vercel · Shopify admin · Revolut (web analytics) · Klaviyo · Browserbase · n8n · Gumloop**.

## Per product — what makes it good
| Product | Signature moves (observed) |
|---|---|
| **Stripe** | Light grey canvas, white cards with hairlines; page title + controls row (Date range · Compare: Previous period · Currency); every metric card = label (i) · value · "US$x previous period" · chart; "Today" header with balance + recommendations side panel; notifications with All / Action required / Updates tabs. |
| **Linear** | Maximum restraint: grey sidebar, white content, monochrome icons; lists as dense rows (ID · status circle · title · assignee · date); view chips (All / Active / Backlog); hierarchy by weight, never colour. |
| **Square** | "Performance · Updated …" meta, compare dropdown (Prior day / Prior Monday / 52 weeks prior), sections as large white panels (Banking: 3 balance columns with dividers; Sales: big line chart), tabular breakdown with "vs Prior day" column. |
| **Vercel** | Workspace switcher + "Find… F" search in sidebar; **Projects grid** of compact cards (icon · name · domain · repo chip · last commit · status icon) with "···" menu; deployments table with status dots (Ready/Error), env labels, branch + commit message, author avatar; detail page = error panel + metadata grid + logs; dark mode is first-class; "Action required" card in the sidebar. |
| **Shopify admin** | Dark top bar with centred search (⌘K), grey sidebar; **KPI strip in one container** (Orders · Items ordered · Returns · Fulfilled · Delivered, each with a tiny sparkline); filter row + saved views; table with status chips (Paid) and a column customiser; Home = greeting + 2 task pills + setup cards + live map. |
| **Revolut (web)** | Dark analytics: dashboard of 4 cards (Spent with line chart vs month, Income bars with avg line, Net cashflow comparison bars, Total assets split bar), period stepper (‹ This month ›), each card titled "Metric >" linking deeper. |
| **Klaviyo** | Assistant prompt at the top, one banner, then "Business performance summary" with two big numbers and "0% vs. previous period" chips, conversion-metric selector + time period compare. |
| **Browserbase** | Getting-started shortcuts in one strip, recent sessions table with "Completed" chips, analytics with **KPI row inside one bordered strip** + chart with metric toggle. |
| **n8n** | Overview: subtitle line, KPI strip of 5 in one bordered container, tabs (Workflows · Credentials · Executions…), searchable list with sort + filter. |
| **Gumloop** | Insights: three plain KPIs (Credits · Chats · Users) without cards, date range popover with presets, share-and-count tables. |

## Patterns to reuse (with when)
1. **Shell:** grey sidebar (workspace switcher, search with shortcut, grouped nav) + white work area; dark top bar only if the brand wants it (Shopify).
2. **Page header:** title + one meta line ("Updated 4:09 PM") + controls (date range, compare to previous period, export / primary action).
3. **KPI strip:** 4–5 metrics **in one container** separated by dividers, each with value + comparison text (+ optional sparkline).
4. **Primary chart:** large, single series, light grid, baseline/previous period dashed (Stripe, Square).
5. **Action panel next to the chart:** recommendations, required actions, alerts (Stripe, Vercel).
6. **Tables:** status chips only for state (Paid, Ready, Error, Completed), dense rows, column customiser, saved views.
7. **Comparison always named:** "previous period", "vs Prior day" — never a bare "+12%".

## Avoid
9 equal floating cards, subtitle under every card, "···" on every card by default, gradient charts, chips for deltas, mixed EN/ID labels.

## Links
Stripe https://mobbin.com/screens/ed214911-d939-4369-b40a-2ebd4c0be155 · https://mobbin.com/screens/d97159b3-dc43-46d4-87af-f0c28cbb2396 · https://mobbin.com/screens/55a2f72d-176f-4e3b-842b-cb999a421c7e
Linear https://mobbin.com/screens/fd1b4d88-f021-49a3-98af-4cd3a87e1d29 · Square https://mobbin.com/screens/a2391f45-04cb-4081-8f5c-f197ac6ea8ba
Vercel https://mobbin.com/screens/ff81f1e9-25b1-46f9-8448-31fa40a77e4b · https://mobbin.com/screens/ee9c9ca1-d199-4d29-8532-eec6ed7b5ca0 · https://mobbin.com/screens/e9576405-bcef-419a-922a-8fb84b044a54
Shopify https://mobbin.com/screens/fb87b68d-8192-495b-913b-e103e73aa7bb · https://mobbin.com/screens/f18701c2-d09a-43a9-a3ba-f060475c638e · Revolut web https://mobbin.com/screens/ef9b430c-0892-423d-96c4-839934a4d578
Klaviyo https://mobbin.com/screens/51d56ac9-d4de-4bed-873f-b6fca60bfe24 · Browserbase https://mobbin.com/screens/5999d971-3c12-4486-9f23-8ff1098139bc · n8n https://mobbin.com/screens/74501727-5549-41ed-833b-46f6d2489783 · Gumloop https://mobbin.com/screens/95548930-658d-49e0-bf4d-6436f9aaadf6
