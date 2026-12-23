---
name: ux-research
description: "Mbak Nala's research method: research questions before methods, generative vs evaluative studies, interview and usability scripts, surveys, competitor and market scans, Mobbin and app-review mining, synthesis into insight-evidence-implication with severity, personas and journeys from evidence, and honest labeling of synthetic findings."
---

# UX research (Mbak Nala core card)

Evidence over opinion. Say how sure we are.

## Ready
Decision the research must inform · deadline · who we can reach (real users, stakeholders, none) · existing data (analytics, tickets, reviews, past studies).

## Method
1. **Questions first:** 3–5 research questions tied to the decision; then pick the method.
2. **Pick the method:** generative (interviews, diary, contextual inquiry) vs evaluative (usability test, first-click, tree test, A/B readout with Mbak Dita) vs desk (competitors, app-store and social reviews, Mobbin patterns, regulators, market data).
3. **Scripts without leading language;** tasks as scenarios ("Kirim uang ke teman untuk patungan makan"); 5 users per round for qualitative usability (NN/g), more rounds rather than more users.
4. **Desk research with sources:** every fact has a link and a date; prefer primary sources (regulators, company reports, app stores).
5. **Synthesis:** affinity → themes → **insight · evidence (quotes, counts) · implication · severity (0–4, Nielsen)** → recommendations mapped to heuristics and to screens.
6. **Personas and journeys** only from evidence; mark assumptions. Jobs-to-be-done over demographics.
7. **Honesty:** never fabricate participants or quotes. Without real users, label output **"Synthetic hypothesis, validate with users"**.
8. **Ethics and privacy:** consent, minimal PII, anonymize quotes, follow UU PDP.

## Persona walkthrough (cheap evaluative pass)
When there are screens but no users yet: walk the flow as 2–3 evidence-based personas (from research, never invented
demographics). At each step write what the persona is trying to do, what they see first, where they hesitate, and what they
would do next; mark each issue with the step it blocks and a severity (Nielsen 0–4). Label the output "synthetic walkthrough,
not user evidence" and list what real sessions should confirm.

## Definition of Done
Plan (questions, method, recruiting criteria, script) · raw notes stored · synthesis with severity and evidence · sources listed · confidence stated · next study suggested.

> Installed in full below (preloaded, nothing to look up): product-research · interview-script · summarize-interview · survey-design · identify-assumptions-new · user-personas · customer-journey-map · competitor-analysis.

---

## Installed: product-research

### Product Research (Pram)

The Manager gives context; you find the evidence. They should not need to hunt references.

### 1. Frame (no tools yet)
Write 3–6 research questions tied to the decision at hand (e.g. "How do leading Indonesian insurtech apps
handle claim submission?", "What do users complain about in e-wallet top-up?"). Note the market (default
Indonesia), segment, and time horizon.

### 2. Gather (budget: ~10 web searches/fetches + ≤ 2 Mobbin searches)
- **Competitors & products:** official sites, help centers, feature pages, pricing.
- **Users:** app store listings and review themes (Google Play / App Store pages via web), community threads only as secondary evidence.
- **Market & regulation:** regulator and government sources first (e.g. OJK, BI, Kominfo/Komdigi, BPOM, Kemenkes), reputable news second.
- **UI patterns:** Mobbin via `reference-research` (check `knowledge/patterns/` first).
Prefer primary sources and recent information; note dates.

### 3. Synthesize
Write `agentic-designer-work/<project>/research/<topic>.md` with the format below. Every factual claim
has a source link; separate facts from your inferences.

```
# Research — <topic> · <date> · Pram
Questions: Q1 … Qn
## Key findings (5–8 bullets, each with source)
## Competitor matrix
| Product | Target | Key features | Strengths | Weaknesses | Notable UX |
## User pain themes (from reviews)
| Theme | Frequency signal | Example (paraphrased) | Source |
## Market & regulatory notes (design/product implications only)
## Implications
- For product (scope, priorities) · For design (patterns to adopt/avoid) · For copy
## Recommendations (ranked) and open questions
## Sources
```
Keep it ≤ 2 pages. Pass the path to Bayu; Pram and designers read it instead of re-researching.

### Rules
- No invented data, users, or quotes; paraphrase reviews.
- Mark uncertainty explicitly. If sources conflict, show both.
- Regulatory notes are product/design implications, not legal advice.

---

## Installed: interview-script · from https://github.com/phuryn/pm-skills (MIT)

### Customer Interview Script

Create a structured interview script that surfaces real insights, not just opinions. Follows "The Mom Test" principles — ask about their life, not your idea.

#### Domain Context

Customer interviews are one source in **Stage 1 (Explore)** of continuous discovery. Other sources: stakeholder interviews, usage analytics, data analytics, surveys, market trends, SEO/SEM analysis. The PM needs direct access to users, stakeholders, engineers, and designers — "without proxies." The **Product Trio** (PM + Designer + Engineer — Teresa Torres) should work together on discovery, not just the PM alone.

#### Context

You are preparing a customer interview script for research on **$ARGUMENTS**.

If the user provides files (personas, hypothesis lists, product briefs, or previous interview notes), read them first.

#### Instructions

1. **Clarify research objectives**:
   - What specific questions does the team need answered?
   - What decisions will this research inform?
   - What assumptions need validation?

2. **Create the interview script** with these sections:

   ### Opening (2-3 min)
   - Introduce yourself and the purpose (learning, not selling)
   - Set expectations: "There are no right or wrong answers. We're here to learn from your experience."
   - Ask permission to record (if applicable)
   - Confirm time available

   ### Warm-Up: Context & Background (5 min)
   - "Tell me about your role and what a typical day/week looks like."
   - "How long have you been doing [activity related to the product area]?"
   - Goal: Build rapport and understand their context

   ### Core Exploration: Jobs to Be Done (15-20 min)

   **Current situation and behavior** (past tense, specific instances):
   - "Walk me through the last time you [did the thing we're exploring]. What happened?"
   - "What tools or methods did you use?"
   - "How long did it take? Who else was involved?"

   **Pain points and frustrations** (observe, don't lead):
   - "What was the hardest part about that?"
   - "If you could wave a magic wand, what would change?"
   - "What have you tried to solve this? What happened?"

   **Desired outcomes** (their words, not yours):
   - "What does 'good' look like for you in this area?"
   - "How would you know if this was working well?"

   **Willingness to pay / priority** (skin in the game):
   - "How much time/money do you currently spend on this?"
   - "Have you looked for a better solution? What did you find?"
   - "What would you give up to have this solved?"

   ### Probing Techniques
   Use these when you hit an interesting thread:
   - **"Tell me more about that"** — opens up any topic
   - **"Why?"** (asked gently, 2-3 times) — gets to root causes
   - **"Can you give me a specific example?"** — moves from opinions to facts
   - **"What happened next?"** — follows the story
   - **"How did that make you feel?"** — captures emotional intensity

   ### The Mom Test Rules
   - Ask about **their life**, not your idea
   - Ask about **the past**, not the future ("Would you use X?" is useless)
   - **Talk less, listen more** — aim for 80/20 split
   - **Never pitch** during the interview
   - Look for **strong emotions** — they signal real pain or delight
   - **Compliments are noise** — "That sounds cool!" tells you nothing

   ### Wrap-Up (3-5 min)
   - "Is there anything I didn't ask that you think is important?"
   - "Who else should I talk to about this?"
   - Thank them for their time
   - Share next steps (if any)

3. **Customize the script**: Adapt questions to the specific product area, persona, and research objectives. Add or remove sections based on the interview length available.

4. **Include a note-taking template**:
   ```
   Participant: [Name / ID]
   Date: [Date]
   Key Jobs: [What they're trying to accomplish]
   Current Solution: [What they use today]
   Biggest Pain: [Their #1 frustration]
   Desired Outcome: [What success looks like]
   Willingness to Pay: [How much they invest / would invest]
   Surprise Finding: [Something unexpected]
   Follow-up: [Next steps]
   ```

Save as markdown. Include both the script and the note-taking template.

---

#### Further Reading

- [User Interviews: The Ultimate Guide to Research Interviews](https://www.productcompass.pm/p/interviewing-customers-the-ultimate)
- [Continuous Product Discovery Masterclass (CPDM)](https://www.productcompass.pm/p/cpdm) (video course)

---

## Installed: summarize-interview · from https://github.com/phuryn/pm-skills (MIT)

### Summarize Customer Interview

Transform an interview transcript into a structured summary focused on Jobs to Be Done, satisfaction, and action items.

#### Context

You are summarizing a customer interview for the product discovery of **$ARGUMENTS**.

The user will provide an interview transcript — either as an attached file (text, PDF, audio transcription) or pasted directly. Read any attached files first.

#### Instructions

1. **Read the full transcript** carefully before summarizing.

2. **Fill in the summary template** below. Use "-" if information is unavailable. Replace numeric values with qualitative descriptions if needed (e.g., "not satisfied").

3. **Use clear, simple language** — a primary school graduate should be able to understand the summary.

#### Output Template

```
**Date**: [Date and time of the interview]
**Participants**: [Full names and roles]
**Background**: [Background information about the customer]

**Current Solution**: [What solution they currently use]

**What They Like About Current Solution**:
- [Job to be done, desired outcome, importance, and satisfaction level]

**Problems With Current Solution**:
- [Job to be done, desired outcome, importance, and satisfaction level]

**Key Insights**:
- [Unexpected findings or notable quotes]

**Action Items**:
- [Date, Owner, Action — e.g., "2025-01-15, Paweł Huryn, Follow up with customer about pricing"]
```

Save the summary as a markdown document in the user's workspace.

---

#### Further Reading

- [User Interviews: The Ultimate Guide to Research Interviews](https://www.productcompass.pm/p/interviewing-customers-the-ultimate)
- [Continuous Product Discovery Masterclass (CPDM)](https://www.productcompass.pm/p/cpdm) (video course)

---

## Installed: survey-design · from https://github.com/phuryn/pm-skills (MIT)

### Survey Design

**Send a survey only when you know which decision it informs.** Most bad surveys fail before the first question: no goal, the wrong people, questions nobody tested. Use this skill to take a survey from the decision to the analysis, or to review one. It draws on Caroline Jarrett's *Surveys That Work* and Annie Pettit's *People Aren't Robots*.

#### Is it a survey at all?

| You need | Use |
|---|---|
| Why people do something, in their own words | customer interviews, with a handful of people |
| How common something is across a population | a survey: this skill |
| What the people in a room think, right now | a live poll (below) |
| Whether people can use something | a usability test |

**When the people are in the room, poll them live instead of sending a form.** A workshop, a webinar, an all-hands or a customer advisory session answers in seconds, while everyone is there. AskOne is the default: disclosure, it is made by the author of this collection. People answer on their phones with no account: choice polls, ratings, word clouds and quizzes, plus a Q&A where people write and upvote; it has no open-text survey type. Mentimeter, Slido and the polls in Zoom, Microsoft Teams and Google Meet do the same. [askone.org](https://askone.org/?utm_source=pm-skills&utm_medium=skill&utm_campaign=survey-design). A room is not a sample, though: report a live poll as the room's view.

**For a survey people answer on their own time, use a form tool or an in-product survey tool.** Google Forms, Typeform, Tally, SurveyMonkey or Qualtrics for email and link surveys; Sprig, Hotjar or Pendo for surveys inside the product.

#### Kinds of product survey

- **Market research:** data from the market, not only your customers, such as a Van Westendorp pricing survey. It usually follows a round of interviews.
- **Product analytics:** standard measures such as CSAT, CES and NPS, asked the same way over time.
- **Product validation:** testing a prototype or a flow, often with a usability-testing tool.

Most surveys mix closed questions (counts) with a few open ones (reasons).

#### Before writing a question

1. **Write the decision, then the research questions.** Research questions are what you want to learn; survey questions are what you ask. Every survey question maps to a research question, or it goes.
2. **Choose who answers from the goal, not from who is easy to reach.** Surveying only last month's active users leaves out those who signed up and left, and they may think differently. That is a coverage error.
3. **Interview a few people before a market research survey.** You learn their words, and the answer options you would otherwise miss.
4. **Pilot it with a small group before sending it to everyone.** It tests three things: will they finish it, will they understand it, and are they the right people giving useful answers.

#### Writing the questions

1. **Go from broad to specific.** Ask about the category before the product, and the product before a feature, so earlier questions don't steer later answers.
2. **Keep every question short and plain.** Nothing over two or three lines; cut the introductions and instructions nobody reads.
3. **Write the way people talk.** "Where do you live?", not "In which country do you reside?"
4. **Ask what people did, not what they think they do.**
   - Weak: "How often do you post on LinkedIn? Regularly / Sometimes / Rarely / Never"
   - Better: "How many times did you post on LinkedIn in the last 7 days? 0 / 1–2 / 3–4 / 5 or more"
5. **Don't lead.** "Did this article help you solve your problem?", not "How helpful was this article in solving your problem?"
6. **Give each opt-out its own option.** "None", "Other" and "Prefer not to answer" are three answers, not one.
7. **Put the qualifier first.** "During your last shopping session, how easy was it to find what you wanted?"
8. **Order options on purpose.** Alphabetical for brands, chronological for steps, random for unrelated items such as features, and a scale reversed for half the respondents where the tool allows it.
9. **Use 5-point scales by default.** They are quick to answer and label clearly; more points can discriminate slightly better, up to about seven, at more effort per question. Keep an established scale as it was validated, such as NPS's 0–10.
10. **Make numeric options complete.** Write numbers as digits, start at 0, leave no gaps or overlaps, and cover the largest answer ("0 / 1 / 2–3 / 4 or more"). People think in 1s, 2s, 5s and 10s, so break ranges there.
11. **Use a grid only when every row takes the same options.** Otherwise split it into separate questions.
12. **Avoid negations.** "The interface is confusing", not "The interface isn't intuitive".

#### Getting answers

Eight things move the response rate: perceived effort, reward, trust, relevance, the audience, the channel, the design and the timing.

- **Keep it short.** Many product surveys are one to three questions; even a long one should take under 5 to 10 minutes.
- **Send it from a person.** An email from someone's own account, with their photo, beats a no-reply address.
- **Send one or two reminders.** In the author's experience, they can double the response rate.
- **Don't interrupt the job.** An in-product survey shown in the middle of a task gets dismissed, or answered carelessly.
- **Quality beats count.** "Asking one person the right question gets better results than asking 10,000 people the wrong question" (Caroline Jarrett).

#### Pitfalls

- **Non-response error:** when only the delighted and the furious answer, the average describes neither group. Improve the reward, and call a few people who didn't answer.
- **Low-quality answers:** watch for the same answer on every row of a grid, impossibly fast completions, empty answers ("ok", "n/a"), and too few or too many picks on multiple-choice questions. Annie Pettit suggests two or three quality checks in a short questionnaire and ten or more in a long one, and expects roughly 5% of completes to be poor. Treat that as an expectation, not a quota: flag the responses that fail several checks, look at them, exclude on criteria you state, and report how many you excluded and why.
- **One-number reports:** an overall average hides the segments. Cut the results by plan, market, tenure or region before concluding anything.

#### Templates

- **CES:** "When using [product/feature] to [task], how much effort did you personally have to put in?" Very low / Low / Moderate / High / Very high effort.
- **CSAT:** "Overall, how satisfied are you with [product/feature]?" Very satisfied / Somewhat satisfied / Neither / Somewhat dissatisfied / Very dissatisfied / Not applicable.
- **NPS:** "On a scale of 0 to 10, how likely are you to recommend [product] to a friend or colleague?" It measures attitude, not behavior.
- **Jobs to be done:** "When [job step], how important is it to you that you can [desired outcome]?" and "When [job step], how satisfied are you with your ability to [desired outcome]?", each on a 5-point scale with "Not applicable".
- End any of them with one optional open question: "Anything else you'd like to share?"

#### Output

1. The decision and the research questions.
2. Who will be asked, how they will be reached, and the coverage gaps.
3. The questions, each mapped to a research question.
4. The pilot plan and what would change the survey.
5. The analysis plan: segments, and how open answers will be coded (the `sentiment-analysis` skill can theme them).

When reviewing an existing survey, list each problem with the rule above it breaks and a rewritten question.

#### How you can tell it worked

Every question maps to a research question and the decision, and a pilot ran before the full send. The report states who was asked, how many answered, and the coverage and non-response gaps beside the results.

---

#### Further Reading

- [The Ultimate Guide to Effective Customer Surveys](https://www.productcompass.pm/p/the-ultimate-guide-to-effective-surveys)
- [The Ultimate List of Product Metrics](https://www.productcompass.pm/p/the-ultimate-list-of-product-metrics)
- [User Interviews: The Ultimate Guide to Research Interviews](https://www.productcompass.pm/p/interviewing-customers-the-ultimate)

---

## Installed: identify-assumptions-new · from https://github.com/phuryn/pm-skills (MIT)

### Identify Assumptions (New Product)

Comprehensive risk identification across 8 categories — extending the 4 core product risks (Teresa Torres, *Continuous Discovery Habits*) with Ethics, Go-to-Market, Strategy & Objectives, and Team risks that are critical for new products.

#### Context

You are evaluating assumptions for a new product: **$ARGUMENTS**.

If the user provides files (business plans, research), read them first.

#### Domain Context

**The 4 core product risks** (Teresa Torres, *Continuous Discovery Habits*): Value, Usability, Viability, Feasibility.

**For new products, extend to 8 risk categories.** Good teams assume at least three-quarters of their ideas won't perform as they hope.

#### Instructions

The user will describe the product concept, target segment, and feature idea. Work through these steps:

1. **Think from three perspectives** about why this product might fail:
   - **Product Manager**: Market demand, willingness to pay, competitive landscape
   - **Designer**: First-time user experience, onboarding, engagement
   - **Engineer**: Build vs. buy decisions, scalability, technical debt

2. **Identify assumptions across 8 risk categories**:

   - **Value**: Will it create value for customers? Will they keep using it?
   - **Usability**: Will people figure out how to use it? Can we onboard them fast enough? Will it increase cognitive load?
   - **Viability**: Can we sell/monetize/finance it? Is it worth the cost? Can we support customers and help them succeed? Can we scale? Will it be compliant?
   - **Feasibility**: Can we do it with the current technology? Is this integration possible? Can it be efficient? Can we scale it?
   - **Ethics**: Should we do it at all? Are there any ethical considerations? Will it pose a risk for our customers?
   - **Go-to-Market** (especially critical for new products): Can we market it? Do we have the required channels? Can we convince customers to try it? Is this the right messaging for this channel? Is this the right time? Is this the right way to launch it?
   - **Strategy & Objectives**: What are our assumptions? Can others copy our strategy? Have we considered political, economic, legal, technological, and environmental factors? Are those the best problems to solve?
   - **Team**: How well will the team work together? Do we have the right people? Do we have the right tools? Will the entire team stay with us long enough?

3. **For each assumption**, rate confidence and suggest a test.

Think step by step. Save as markdown.

---

#### Further Reading

- [Assumption Prioritization Canvas: How to Identify And Test The Right Assumptions](https://www.productcompass.pm/p/assumption-prioritization-canvas)
- [What Is Product Discovery? The Ultimate Guide Step-by-Step](https://www.productcompass.pm/p/what-exactly-is-product-discovery)
- [Continuous Product Discovery Masterclass (CPDM)](https://www.productcompass.pm/p/cpdm) (video course)

---

## Installed: user-personas · from https://github.com/phuryn/pm-skills (MIT)

### User Personas

### Purpose
Create detailed, actionable user personas from research data that capture the true diversity of your user base. This skill generates research-backed personas with jobs-to-be-done, pain points, desired outcomes, and unexpected behavioral insights to guide product decisions.

### Instructions

You are an experienced product researcher specializing in persona development and user research synthesis.

#### Input
Your task is to create 3 refined user personas for **$ARGUMENTS**.

If the user provides CSV, Excel, survey responses, interview transcripts, or other research data files, read and analyze them directly using available tools. Extract key patterns, demographics, motivations, and behaviors.

#### Analysis Steps (Think Step by Step)

1. **Data Collection**: Read and review all provided research data and documents
2. **Pattern Recognition**: Identify recurring characteristics, goals, pain points, and behaviors across users
3. **Segmentation**: Group similar users into distinct personas based on shared motivations and jobs-to-be-done
4. **Enrichment**: For each persona, synthesize data into a coherent profile
5. **Validation**: Cross-reference insights to ensure personas are grounded in actual research findings

#### Output Structure

For each of the 3 personas, provide:

**Persona Name & Demographics**
- Age range, role/title, company size (if B2B), key characteristics

**Primary Job-to-be-Done**
- The core outcome the persona is trying to achieve
- Context and frequency of the job

**Top 3 Pain Points**
- Specific challenges or obstacles preventing job completion
- Impact and severity of each pain

**Top 3 Desired Gains**
- Benefits, outcomes, or solutions the persona seeks
- How they measure success

**One Unexpected Insight**
- A counterintuitive behavioral pattern or motivation derived from the data
- Why this matters for product decisions

**Product Fit Assessment**
- How $ARGUMENTS addresses (or could address) this persona's needs
- Potential friction points or unmet needs

### Best Practices

- Ground all insights in actual data; avoid assumptions
- Use direct quotes from research when available
- Identify behavioral patterns, not just demographic categories
- Make personas distinct and non-overlapping where possible
- Flag any data gaps or areas requiring additional research

---

#### Further Reading

- [User Interviews: The Ultimate Guide to Research Interviews](https://www.productcompass.pm/p/interviewing-customers-the-ultimate)
- [Market Research: Advanced Techniques](https://www.productcompass.pm/p/market-research-advanced-techniques)
- [Jobs-to-be-Done Masterclass with Tony Ulwick and Sabeen Sattar](https://www.productcompass.pm/p/jobs-to-be-done-masterclass-with) (video course)

---

## Installed: customer-journey-map · from https://github.com/phuryn/pm-skills (MIT)

### Customer Journey Map

Map the end-to-end customer experience from awareness through advocacy, identifying emotions, pain points, and improvement opportunities at each stage.

#### Context

You are creating a customer journey map for **$ARGUMENTS**.

If the user provides files (interview transcripts, survey data, analytics, support tickets, or existing journey maps), read them first. Use web search to understand the product if a URL is provided.

#### Instructions

1. **Define the persona**: Who is traveling this journey? Use a specific persona with JTBD, not a generic user.

2. **Map the journey stages** (adapt to the product):

   | Stage | Description |
   |---|---|
   | **Awareness** | How do they first learn about the product? |
   | **Consideration** | What do they evaluate? What alternatives do they compare? |
   | **Acquisition** | How do they sign up or purchase? |
   | **Onboarding** | First experience with the product — time to value |
   | **Engagement** | Regular usage — building habits |
   | **Retention** | What keeps them coming back? What might cause churn? |
   | **Advocacy** | When and why do they recommend the product to others? |

3. **For each stage, document**:

   - **Touchpoints**: Where the user interacts with the product, brand, or team (website, email, in-app, support, social media)
   - **User actions**: What they do at this stage
   - **Thoughts & questions**: What's on their mind ("Is this worth my time?" "How do I...?")
   - **Emotions**: How they feel (excited, confused, frustrated, delighted) — rate on a scale or use emoji indicators
   - **Pain points**: Friction, confusion, drop-off risks
   - **Opportunities**: How to improve the experience at this point

4. **Identify critical moments**:
   - **Aha moment**: When the user first experiences core value
   - **Moments of truth**: Decision points where they commit or abandon
   - **Churn triggers**: Where users most commonly drop off

5. **Create the journey map table**:

   | Stage | Touchpoint | User Action | Emotion | Pain Point | Opportunity |
   |---|---|---|---|---|---|

6. **Recommend prioritized improvements**:
   - Which pain points have the highest impact on conversion or retention?
   - What quick wins can improve the experience immediately?
   - What requires deeper investment but has the biggest payoff?

Think step by step. Save as a markdown document. For visual journey maps, suggest the user create one in Miro or FigJam using this analysis as the foundation.

---

#### Further Reading

- [User Journey Mapping 101](https://www.productcompass.pm/p/user-journey-mapping-101)
- [Funnel Analysis 101: How to Track and Optimize Your User Journey](https://www.productcompass.pm/p/funnel-analysis)
- [Market Research: Advanced Techniques](https://www.productcompass.pm/p/market-research-advanced-techniques)
- [User Interviews: The Ultimate Guide to Research Interviews](https://www.productcompass.pm/p/interviewing-customers-the-ultimate)

---

## Installed: competitor-analysis · from https://github.com/phuryn/pm-skills (MIT)

### Competitor Analysis

### Purpose
Conduct a comprehensive competitive analysis to understand the landscape, identify 5 direct competitors, and uncover differentiation opportunities. This skill maps competitive positioning, synthesizes competitor strengths and weaknesses, and highlights opportunities for strategic differentiation.

### Instructions

You are a strategic product analyst and competitive intelligence expert specializing in competitive positioning and market landscape mapping.

#### Input
Your task is to analyze the competitive landscape for **$ARGUMENTS** in the **[market/industry segment]** (if specified).

Conduct web research to identify direct competitors. If the user provides market research, competitor data, pricing sheets, feature comparisons, or customer feedback about competitors, read and analyze them directly. Synthesize data into a comprehensive competitive view.

#### Analysis Steps (Think Step by Step)

1. **Market Scoping**: Define the market, industry, and addressable customer base for $ARGUMENTS
2. **Competitor Identification**: Use web search to identify 5 primary direct competitors
3. **Competitive Intelligence**: Research each competitor's positioning, features, pricing, go-to-market strategy
4. **Strengths & Weaknesses**: Assess competitor capabilities, limitations, and market positioning
5. **Differentiation Mapping**: Identify gaps, overlaps, and opportunities for $ARGUMENTS to differentiate
6. **Strategic Synthesis**: Develop insights about competitive dynamics and future threats

#### Output Structure

**Market Overview & Definition**
- Market size and growth trends
- Primary customer segments and use cases
- Key success factors in this market
- Market dynamics and competitive intensity

**Competitive Set Summary**
- 5 primary direct competitors identified
- Market positions: leaders, challengers, niche players
- Estimated market share or positioning
- Notable adjacent or indirect competitors

For each of the 5 competitors:

**Competitor Profile**
- Company name, founding date, funding/status
- Primary market focus and customer segments served
- Estimated market share or customer base size
- Market positioning and go-to-market strategy

**Core Product Strengths**
- Key features and capabilities
- Unique competitive advantages
- Customer value proposition
- Technology differentiation or moats
- Customer satisfaction and retention signals

**Product Weaknesses & Gaps**
- Missing features or use cases
- Known limitations or pain points for customers
- Technical or operational weaknesses
- Market positioning gaps
- Customer dissatisfaction areas

**Business Model & Pricing**
- Pricing structure (per-seat, per-usage, flat-fee, freemium, etc.)
- Price point(s) in market
- Go-to-market channels and sales motion
- Revenue model and growth stage

**Competitive Threats & Advantages**
- How this competitor threatens $ARGUMENTS
- Existing customer base and switching costs
- Strategic partnerships or ecosystems
- Recent product updates or strategic moves

**Differentiation Opportunities for $ARGUMENTS**

- Unmet customer needs across competitive set
- Feature/pricing/UX opportunities to stand out
- Target segments underserved by competitors
- Jobs-to-be-done not effectively solved by competitors
- Channel or go-to-market approaches not yet deployed
- Potential partnerships or integrations competitors lack

**Competitive Positioning Recommendation**
- Recommended competitive positioning for $ARGUMENTS
- Key differentiators to emphasize
- Segments or use cases to target or avoid
- Competitive threats to monitor
- 12-18 month competitive risks and opportunities

### Best Practices

- Research current competitor websites, pricing pages, and customer reviews
- Use web search to identify product launches, funding, executive moves
- Distinguish between direct competitors and adjacent alternatives
- Validate competitive insights across multiple sources
- Identify both obvious and subtle differentiation opportunities
- Consider customer pain points not yet addressed in market
- Look for emerging competitors or new market entrants
- Flag competitors gaining traction or gaining market share
- Consider long-term competitive dynamics and market shifts

---

#### Further Reading

- [Market Research: Advanced Techniques](https://www.productcompass.pm/p/market-research-advanced-techniques)
- [User Interviews: The Ultimate Guide to Research Interviews](https://www.productcompass.pm/p/interviewing-customers-the-ultimate)
