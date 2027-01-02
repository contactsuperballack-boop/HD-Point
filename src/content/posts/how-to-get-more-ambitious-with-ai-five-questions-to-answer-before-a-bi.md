---
title: "How to get more ambitious with AI: five questions to answer before a bigger ask"
summary: "Nigerian firms went from under 5% AI use in 2022 to about 40% in 2025. Depth is the gap, and five questions help close it."
description: "Nigerian firms went from under 5% AI use in 2022 to about 40% in 2025. Depth is the gap, and five questions help close it."
style: launch
date: 2027-01-02T18:47:47.583Z
type: skills_guide
region: "Nigeria"
sponsored: false
draft: false
verified: 14
stated: 11
topic: ai
home: true
assets: [hero, deck]
read: 12
ctas: [{"label":"Read the goal-setting review","url":"https://home.ubalt.edu/tmitch/642/articles syllabus/locke pract goal setting 2002 am psy.pdf"},{"label":"Read the Planet Nine story","url":"https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/"}]
image: "/assets/how-to-get-more-ambitious-with-ai-five-questions-to-answer-before-a-bi/thumb.svg"
---

![Key figure: 40%, Nigerian formal firms using AI in 2025](/assets/how-to-get-more-ambitious-with-ai-five-questions-to-answer-before-a-bi/thumb.svg)

AI use among Nigerian formal firms rose from under 5% in 2022 to about 40% in 2025, according to the World Bank's Enterprise Survey on AI Adoption as reported by Nairametrics [[c1]](#src-c1). The same report adds that matching adoption rates does not mean matching depth or sophistication of use [[c2]](#src-c2).

Depth of use, meaning how far AI changes the way you work, is the subject of this guide. The two figures above measure different groups, formal firms in one and AI-aware Nigerians in the other [[c1]](#src-c1)[[c5]](#src-c5). A September Gallup and Microsoft survey found that 68% of AI-aware Nigerians expect AI to help their country, 20% had used it and 8.5% used it daily, against 22.8% of Americans [[c5]](#src-c5). PwC said on 18 May 2026 that African organisations show strong intent but fall behind global leaders in turning it into measurable returns [[c4]](#src-c4).

This guide offers five questions to answer before you ask a model for something bigger than a single task. They draw on goal-setting research, an astronomy case, the delusional prompting debate (asking a model for an oversized goal on purpose) and the limits Nigerian users report: data costs, power cuts and language coverage [[c9]](#src-c9)[[c18]](#src-c18)[[c11]](#src-c11)[[c7]](#src-c7)[[c24]](#src-c24).

> **Key takeaways**
> - Adoption is rising fast in Nigeria, but surveys show use and depth are different measures [[c1]](#src-c1)[[c2]](#src-c2)[[c3]](#src-c3).
> - Specific, difficult goals beat "do your best" in 2002 goal-setting research, until ability runs out or commitment lapses [[c9]](#src-c9)[[c10]](#src-c10).
> - Every bigger ask needs a floor (the partial result you would still accept), and a check that does not rely on the model grading itself [[c18]](#src-c18)[[c20]](#src-c20)[[c22]](#src-c22).
> - Data costs, power cuts and language coverage are planning inputs for African users, not footnotes [[c7]](#src-c7)[[c24]](#src-c24).
> - Delusional prompting is community lore and not a validated method, so treat it as a hypothesis to test [[c12]](#src-c12)[[c15]](#src-c15).

## Use is not the same as ambition

Several recent surveys measure AI use in Africa, and they disagree because they ask different people different questions [[c5]](#src-c5)[[c6]](#src-c6). The table puts them side by side.

| Survey | Finding | Source |
|---|---|---|
| World Bank, formal firms with at least 5 employees | About 40% of Nigerian firms used AI in 2025, up from under 5% in 2022 | [[c1]](#src-c1) |
| PwC Hopes & Fears 2025, 1,753 workers in 5 countries | 64% used AI in the past year, with wide differences in depth | [[c3]](#src-c3) |
| Gallup and Microsoft, September | 20% of AI-aware Nigerians had used AI and 8.5% used it daily | [[c5]](#src-c5) |
| Opera, nearly 68,000 respondents | 67% of internet users in Nigeria, Kenya and South Africa use AI daily | [[c6]](#src-c6) |

The Opera figure of 67% and the Gallup figure of 8.5% should not be compared directly, because the first covers connected internet users and the second covers AI-aware Nigerians [[c5]](#src-c5)[[c6]](#src-c6). What they share is a warning: a headline adoption number hides how deeply people use the tools [[c3]](#src-c3).

One detail from the World Bank data shows why the depth question matters. 21% of Nigerian firms that rely mainly on handwritten records have adopted AI in some form, mostly through mobile chatbot apps [[c2]](#src-c2). That is real use, and it is also far from redesigning how a business runs.

## Why a bigger ask works, and where it stops

Locke and Latham's 2002 review says specific, difficult goals consistently led to higher performance than urging people to do their best, with effect sizes from .42 to .80 [[c9]](#src-c9). An effect size is a standard measure of how large a difference is [[c9]](#src-c9).

The same review names the limits: performance levelled off or decreased only when the limits of ability were reached or when commitment to a highly difficult goal lapsed [[c10]](#src-c10). For a model, ability limits are the task being beyond current tools, and lapsed commitment is you abandoning the job halfway [[c10]](#src-c10).

The AI version of this idea is called delusional prompting. MindStudio defines it as giving a coding agent an oversized goal instead of a modest one, and says a vague goal such as "make this faster" is met by the first easy fix, a 10-20% gain, after which the agent stops [[c11]](#src-c11).

The evidence is thin. MindStudio labels the rule that reaching a third of the way to a 100x goal can beat fully hitting a 20% goal as community lore and not a measured result [[c12]](#src-c12). The FelixKruger skill that popularised the idea says in its README that it is "not a scientifically validated prompt optimization technique" [[c15]](#src-c15). Results are mixed, and one widely shared anecdote had an agent asked for a 10x faster CI pipeline reach 8x [[c13]](#src-c13).

Addy Osmani offers a practical version, the "divide by 30" exercise: take an estimate of 3 months, divide it by 30, and ask what would have to be true to finish in 3 days [[c16]](#src-c16). He sorts the answers into real constraints, legacy assumptions and missing verification [[c16]](#src-c16).

## The five questions

Each question below names the evidence behind it and one exercise you can run on a real task [[c9]](#src-c9)[[c18]](#src-c18)[[c24]](#src-c24)[[c20]](#src-c20)[[c10]](#src-c10).

| # | Question | What it protects you from | Source |
|---|---|---|---|
| 1 | What result would prove it worked? | Asking for "better" and getting the first easy fix | [[c9]](#src-c9)[[c11]](#src-c11) |
| 2 | What counts as partial success? | Abandoning a big goal when it is only partly met | [[c18]](#src-c18)[[c12]](#src-c12) |
| 3 | What raw material does the model need, in which language, on what connection? | Thin results from thin inputs | [[c24]](#src-c24)[[c7]](#src-c7) |
| 4 | Who or what checks the result? | Believing a striking answer | [[c20]](#src-c20)[[c22]](#src-c22) |
| 5 | When do you stop? | Spending budget after ability has run out | [[c10]](#src-c10)[[c13]](#src-c13) |

### 1. What result would prove it worked?

A target you can measure turns a request into a goal in the sense the research uses [[c9]](#src-c9). Compare two asks for a restaurant's WhatsApp ordering: "improve our replies" and "bring reply times from 15-20 minutes to under 5 minutes" [[c25]](#src-c25). The second is the shape of one vendor-reported result from a Lagos restaurant using Grace AI Lab's system, which reportedly recorded a 30% drop in order errors; the article does not say who measured it [[c25]](#src-c25).

Terence Tao argues that AI used with more imagination than pointing an agent at open problems can reward exposition, community building and new directions [[c23]](#src-c23). A goal can be better aimed as well as larger [[c23]](#src-c23).

Exercise: pick a task you repeat weekly. Write the current result as a number, then write the number you would be proud of, and ask the model what would have to be true to reach it [[c16]](#src-c16). Turn each answer into a line of your prompt, and drop the ones you cannot do [[c16]](#src-c16).

### 2. What counts as partial success?

Koblischke, an astrophysics PhD student, asked Claude to find Planet Nine and added that a new dwarf planet candidate would do [[c18]](#src-c18). The fallback kept a very large goal useful: the search produced a promising candidate in just under five hours [[c18]](#src-c18).

MindStudio's rule of thumb points the same way, with the caveat that it is lore and needs an invariant that cannot quietly break [[c12]](#src-c12). Write down the floor before you start, so a partial result is recorded as progress and not as a failure [[c12]](#src-c12).

Exercise: finish the sentence "If the model only gets part of the way, I still want..." before you send the prompt [[c18]](#src-c18).

### 3. What raw material, language and connection does it need?

The Planet Nine search worked because Claude tested its software on artificial objects inserted into real TESS telescope images, so the method met real data [[c19]](#src-c19). A bigger ask needs real inputs: your sales records, your customer messages, your own photos.

Language is an input too. Lelapa AI's AfroBench covers 64 African languages, and Lelapa reports that performance correlates strongly with the amount of digital text available for a language [[c24]](#src-c24). The source is a vendor blog post with no per-language scores, so test the model on a handful of your own examples in Yoruba, Hausa, Igbo, Pidgin or Swahili before building on it [[c24]](#src-c24).

Connection and power are planning inputs. 68% of Opera Mini users run out of mobile data before their bundle renews at least a few times a month, and power cuts are a barrier for 39% of internet users in Nigeria [[c7]](#src-c7). Plan long jobs in one sitting, save partial results as you go and ask for short outputs you can read offline [[c7]](#src-c7).

Exercise: list the raw files the task needs and where they live, then run the model on a handful of examples in the language your customers use [[c24]](#src-c24).

### 4. Who or what checks the result?

The Koblischke case is instructive because the check came from outside the model. A Subaru telescope image not used in the orbit computation showed the object where predicted, and an MIT team led by Te Han posted a preprint (a paper shared before peer review) listing eleven unknown objects, one of which Koblischke matched to his candidate [[c20]](#src-c20). The object remains a candidate and not a confirmed discovery, and its size of 700-900 km depends on an assumed reflectivity [[c21]](#src-c21).

MindStudio recommends deliberately breaking a few lines to confirm the test suite turns red, keeping some tests hidden from the agent and using a council of different AI models as judges [[c14]](#src-c14). Rieseberg, an engineering manager at Anthropic, gives the same advice in plain form: models should not grade their own work [[c22]](#src-c22).

Osmani says most people stop at about 2x while believing they aim at 10x, so they never build the verification machinery that 10x needs [[c17]](#src-c17). Students in the Opera survey show the same instinct: 61% worry about convincing but incorrect answers [[c8]](#src-c8).

Exercise: name the person, dataset or second tool that will check the result, and write what a failing result would look like [[c14]](#src-c14)[[c20]](#src-c20). A small trader can read each drafted reply against the real order before sending it [[c14]](#src-c14).

### 5. When do you stop?

Ability limits are real [[c10]](#src-c10). MindStudio says the technique needs measurable success criteria, some users flagged token cost from many iterations and small, well-scoped tasks should just be asked for directly [[c13]](#src-c13).

Set a cap before you begin: a limit on attempts, a time limit or a data budget [[c13]](#src-c13). When the cap arrives, continue only if the result is above your floor from question 2 and the check from question 4 passed; otherwise stop and ask what input was missing [[c10]](#src-c10)[[c12]](#src-c12).

## A worked example for a small business

This illustration is assembled from the five questions and is not a quote from any source [[c9]](#src-c9)[[c18]](#src-c18). A Lagos food seller replies to orders on WhatsApp and wants a bigger result than faster typing. Remove customers' names and phone numbers from the messages before attaching them [[c25]](#src-c25).
> 
> I run a food business in Lagos and take orders on WhatsApp. Reply times are now between 15 and 20 minutes. Goal: under 5 minutes, and fewer wrong orders than now. If you cannot reach that, give me the best result you can and tell me what you could not do. I am attaching real customer messages in English and Pidgin. Test your draft replies on them and list the ones you are least sure about. Tell me what I should check myself before I use this with customers. Give me one set of draft replies with your test results, then stop.

The prompt states the result, the floor, the raw material, the language, the check and the stop rule in turn [[c9]](#src-c9)[[c18]](#src-c18)[[c24]](#src-c24)[[c25]](#src-c25). Grace AI Lab's Lagos case is a vendor-reported example of this kind of goal, and the figures are not independently verified [[c25]](#src-c25).

## Where ambitious asks go wrong

| Failure | Evidence | Guard |
|---|---|---|
| Vague goal | The agent takes the first easy fix and stops [[c11]](#src-c11) | Write a measurable result [[c9]](#src-c9) |
| Striking result that nobody checked | The Planet Nine object is still a candidate [[c21]](#src-c21) | Use an outside check [[c20]](#src-c20)[[c22]](#src-c22) |
| Model grades itself | One model tends to favor its own work [[c14]](#src-c14) | Use a council or a human [[c14]](#src-c14) |
| Hype from lore | The method is not scientifically validated [[c15]](#src-c15) | Test on a small task first [[c13]](#src-c13) |
| Ambition without skills or data | Adoption is wide and depth is thin [[c2]](#src-c2)[[c3]](#src-c3) | Start with the inputs in question 3 [[c7]](#src-c7)[[c24]](#src-c24) |

## Try this week

1. Pick one task you repeat and write its current result as a number [[c9]](#src-c9).
2. Write the floor, the partial result you would still accept [[c18]](#src-c18).
3. Gather the raw material and test the model in your own language [[c24]](#src-c24).
4. Name the outside check before you start [[c20]](#src-c20)[[c22]](#src-c22).
5. Set a cap on attempts or data, run the task and compare the result with the floor [[c13]](#src-c13).

## Glossary

- Adoption: whether a firm or person uses AI at all, measured in surveys such as the World Bank's [[c1]](#src-c1).
- Depth of use: how far AI changes how work is done, which adoption rates do not capture [[c2]](#src-c2).
- Effect size: a standard measure of how large a difference is [[c9]](#src-c9).
- Invariant: something that must stay true while the model optimises, such as passing tests [[c12]](#src-c12).
- Floor: the partial result you would still accept, as with Koblischke's fallback [[c18]](#src-c18).
- Preprint: a paper shared publicly before peer review [[c20]](#src-c20).
- Outside judge: a person, dataset or second tool that checks the result [[c22]](#src-c22).

## Frequently asked questions

<details><summary>Does a bigger goal always get a better result?</summary>No. The 2002 review found that performance levelled off or decreased when ability limits were reached or commitment lapsed. <small>[[c10]](#src-c10)</small></details>
<details><summary>Is delusional prompting proven?</summary>No. MindStudio calls the rule of thumb community lore, and the FelixKruger skill says it is not scientifically validated. <small>[[c12]](#src-c12)[[c15]](#src-c15)</small></details>
<details><summary>Does this work in Yoruba, Hausa or Igbo?</summary>It depends on how much digital text exists for the language, so test on your own examples first. <small>[[c24]](#src-c24)</small></details>
<details><summary>What if my data or power is unreliable?</summary>Plan long jobs in one sitting and save partial results, because data and power limits are common among Nigerian users. <small>[[c7]](#src-c7)</small></details>
<details><summary>Was the Planet Nine result confirmed?</summary>No. It is a dwarf planet candidate whose size depends on an assumed reflectivity. <small>[[c21]](#src-c21)</small></details>

## Slide deck

<iframe src="/assets/how-to-get-more-ambitious-with-ai-five-questions-to-answer-before-a-bi/deck.html" title="Slide deck: How to get more ambitious with AI: five questions to answer before a bigger ask" loading="lazy" style="width:100%;aspect-ratio:16/9;border:1px solid #C9CDE0"></iframe>

<p class="asset-actions"><a class="icon-btn" href="/assets/how-to-get-more-ambitious-with-ai-five-questions-to-answer-before-a-bi/deck.html" target="_blank" rel="noopener" aria-label="Open the slide deck" title="Open the slide deck"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a></p>

## Sources
- <span id="src-c1">[c1]</span> Verified: https://nairametrics.com/2026/08/04/world-bank-ai-adoption-among-nigerian-firms-jumps-to-40-matching-us-levels/
- <span id="src-c2">[c2]</span> Verified: https://nairametrics.com/2026/08/04/world-bank-ai-adoption-among-nigerian-firms-jumps-to-40-matching-us-levels/
- <span id="src-c3">[c3]</span> Verified: https://techcabal.com/?p=175213
- <span id="src-c4">[c4]</span> Verified: https://www.pwc.com/ng/en/press-room/pwc-ai-performance-findings.html
- <span id="src-c5">[c5]</span> Verified: https://weetracker.com/2026/12/17/africa-ai-adoption-data-costs-old-phones/
- <span id="src-c6">[c6]</span> Verified: https://weetracker.com/2026/12/17/africa-ai-adoption-data-costs-old-phones/
- <span id="src-c7">[c7]</span> Verified: https://weetracker.com/2026/12/17/africa-ai-adoption-data-costs-old-phones/
- <span id="src-c8">[c8]</span> Verified: https://weetracker.com/2026/12/17/africa-ai-adoption-data-costs-old-phones/
- <span id="src-c9">[c9]</span> Verified: https://home.ubalt.edu/tmitch/642/articles syllabus/locke pract goal setting 2002 am psy.pdf
- <span id="src-c10">[c10]</span> Verified: https://goal-lab.psych.umn.edu/orgpsych/2020/readings/5.%20Motivation/Locke%20&%20Latham%20(2002).pdf
- <span id="src-c11">[c11]</span> Verified: https://www.mindstudio.ai/blog/delusional-prompting-ai-agents
- <span id="src-c12">[c12]</span> Verified: https://www.mindstudio.ai/blog/delusional-prompting-ai-agents
- <span id="src-c13">[c13]</span> Verified: https://www.mindstudio.ai/blog/delusional-prompting-ai-agents
- <span id="src-c14">[c14]</span> Verified: https://www.mindstudio.ai/blog/delusional-prompting-ai-agents
- <span id="src-c15">[c15]</span> Company-stated: https://github.com/FelixKruger/delusional-prompting
- <span id="src-c16">[c16]</span> Company-stated: https://www.inside.com.tw/article/43110-addy-osmani-ambitious-agents-10x-100x-verification-kill-slop-scales
- <span id="src-c17">[c17]</span> Company-stated: https://www.inside.com.tw/article/43110-addy-osmani-ambitious-agents-10x-100x-verification-kill-slop-scales
- <span id="src-c18">[c18]</span> Company-stated: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c19">[c19]</span> Company-stated: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c20">[c20]</span> Company-stated: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c21">[c21]</span> Company-stated: https://letsdatascience.com/news/claude-finds-bright-dwarf-planet-candidate-in-public-telescope-a83105f3
- <span id="src-c22">[c22]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c23">[c23]</span> Company-stated: https://ai-tldr.dev/releases/terry-tao-math-2-0-oct06/
- <span id="src-c24">[c24]</span> Company-stated: https://lelapa.ai/blog/how-well-do-llms-understand-your-home-language
- <span id="src-c25">[c25]</span> Company-stated: https://www.vanguardngr.com/?p=2850068

*AI-assisted. Every claim above is linked to a source.*
