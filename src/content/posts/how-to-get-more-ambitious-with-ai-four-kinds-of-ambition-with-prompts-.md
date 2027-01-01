---
title: "How to get more ambitious with AI: four kinds of ambition, with prompts and exercises"
summary: "A practical guide built on Felix Rieseberg's tutorial, with an exercise for each kind of ambition and the evidence on hard goals."
description: "A practical guide built on Felix Rieseberg's tutorial, with an exercise for each kind of ambition and the evidence on hard goals."
style: launch
date: 2027-01-01T20:00:32.853Z
type: skills_guide
region: "Global"
sponsored: false
draft: true
verified: 10
stated: 16
topic: ai
home: true
assets: [hero, deck]
read: 10
ctas: [{"label":"Read the tutorial","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/"},{"label":"Read the goal-setting review","url":"https://home.ubalt.edu/tmitch/642/articles syllabus/locke pract goal setting 2002 am psy.pdf"}]
image: "/assets/how-to-get-more-ambitious-with-ai-four-kinds-of-ambition-with-prompts-/thumb.svg"
---

![Key figure: 200 milliseconds, load time target](/assets/how-to-get-more-ambitious-with-ai-four-kinds-of-ambition-with-prompts-/thumb.svg)

An astrophysics PhD student asked Claude to find Planet Nine, and added that a new dwarf planet candidate would do as a fallback [[c21]](#src-c21). In just under five hours the search produced a promising candidate [[c21]](#src-c21). What matters here is the shape of the request: a very large goal, a fallback that still counted as success, and independent checks that came afterwards [[c21]](#src-c21)[[c23]](#src-c23).

This guide turns that habit into exercises you can run yourself. It follows Felix Rieseberg's October 2026 tutorial on being more ambitious with models, adds the research on hard goals, and keeps the limits in view [[c1]](#src-c1)[[c17]](#src-c17)[[c18]](#src-c18).

> **Key takeaways**
> - Rieseberg names four kinds of ambition: Speed, Altitude, Depth and Range, and skips Speed because it is well established [[c2]](#src-c2).
> - Altitude means asking for what should happen next, Depth means using a professional's tools and methods, and Range means drawing on more fields than the task needs [[c3]](#src-c3)[[c7]](#src-c7)[[c11]](#src-c11).
> - Research on goal setting finds that specific, difficult goals beat "do your best", until ability runs out or commitment lapses [[c17]](#src-c17)[[c18]](#src-c18).
> - Big goals need an outside check, because models should not grade their own work [[c9]](#src-c9)[[c23]](#src-c23).
> - The guide has limits: vague ambition fails, and creative work suits Altitude less well [[c5]](#src-c5).

## Who wrote the tutorial, and a disclosure

Rieseberg published the tutorial on 13 October 2026 and modified it on 16 October 2026 [[c1]](#src-c1). He is an engineering manager at Anthropic and writes that he works on Claude [[c1]](#src-c1). Anthropic makes Claude, so the advice comes from someone with a stake in people using models more, and HD Point has not tested it [[c1]](#src-c1). Most of the method below comes from that one tutorial and is tagged company-stated, while the goal-setting research and the astronomy example come from other sources [[c1]](#src-c1)[[c17]](#src-c17)[[c21]](#src-c21).

His thesis is that models are uneven in what they can do, so people should aim higher with them [[c2]](#src-c2).

## Why ambition is a skill you can practise

Goal-setting research gives the idea its footing. Locke and Latham's 2002 review says specific, difficult goals consistently led to higher performance than urging people to do their best [[c17]](#src-c17). The meta-analysis effect sizes ranged from .42 to .80 [[c17]](#src-c17).

The same review names two limits: performance levelled off or decreased only when the limits of ability were reached or when commitment to a highly difficult goal lapsed [[c18]](#src-c18). Effect size is a standard measure of how large a difference is [[c17]](#src-c17). Rieseberg also argues that self-efficacy, the belief in one's own ability, can be increased, and the only support for that in this guide is his own argument [[c15]](#src-c15).

| Evidence | What it shows | Source |
|---|---|---|
| Locke and Latham, 2002 | Specific, difficult goals beat "do your best" | [[c17]](#src-c17) |
| Locke and Latham, 2002 | The effect stops at the limits of ability or when commitment lapses | [[c18]](#src-c18) |
| Collison's Fast page, per Matt Rickard | Eiffel Tower in 739 days, Boeing 747 in 930 days, Empire State Building in 410 days | [[c19]](#src-c19) |
| Collison's contrast | One San Francisco bus lane slated to take more than 7k days | [[c20]](#src-c20) |

## The four kinds of ambition

Rieseberg separates ambition into four kinds, and the table shows what each asks of you [[c2]](#src-c2).

| Kind | What it asks | Example from the tutorial | Source |
|---|---|---|---|
| Speed | Do the same task faster | Skipped because it is well established | [[c2]](#src-c2) |
| Altitude | Ask for what should happen next | From fixing crashes to keeping apps crash-free | [[c3]](#src-c3) |
| Depth | Use a professional's tools and methods | Databases and statistical models, not markdown tables | [[c7]](#src-c7) |
| Range | Draw on more fields than the task needs | A crew of analyst, journalist and editor for a deck | [[c11]](#src-c11)[[c13]](#src-c13) |

## Altitude: ask for what happens next

Altitude means asking what you want to happen next, beyond the immediate goal [[c3]](#src-c3). Rieseberg moved from asking Claude to fix individual crashes to asking it to keep his apps crash-free [[c3]](#src-c3).

His quarterly business review example shows the pattern in three steps [[c4]](#src-c4). First, give the model as much raw data as possible and ask what changed, why and what to do [[c4]](#src-c4). Second, ask it for the three most urgent decisions with arguments for and against each [[c4]](#src-c4). Third, ask it to design a better way to catch problems early than a quarterly deck, validate it against the company's history and run it alongside the current process for a quarter [[c4]](#src-c4).

A prompt built from that pattern follows. It is an illustration assembled from the tutorial's steps, not a quote from it [[c4]](#src-c4).

> Here is all our sales and support data for the last quarter. Tell me what changed, why, and what we should do. Then name the three most urgent decisions and argue for and against each. Finally, design a better way to catch these problems early than a quarterly deck, check it against our history, and propose how to run it next to the current process. [[c4]](#src-c4)

Altitude needs groundwork. For his crash work, Claude needed crash reports, a mapping from app versions to git commits, and Windows, macOS and Linux machines to reproduce and verify fixes [[c6]](#src-c6). He cautions that Altitude works less well for creative work, and that vague requests such as "go make money" did not work for most businesses in 2026 [[c5]](#src-c5).

## Depth: use the professional's methods

Depth means pushing the model to use the tools and methods of top professionals, not just their vocabulary [[c7]](#src-c7). His example is databases and statistical models instead of markdown tables [[c7]](#src-c7).

Three Depth techniques appear in the tutorial [[c8]](#src-c8)[[c9]](#src-c9).

1. Set an unreasonable goal and frame it as reasonable, such as cutting load time from 5 seconds to 200 milliseconds [[c8]](#src-c8).
2. Challenge assumptions with raw data, for example testing the belief that churn, meaning customers leaving, is an onboarding problem [[c9]](#src-c9).
3. Produce new knowledge, such as simulating customers, finding the earliest churn signal and testing it on unseen data [[c9]](#src-c9).

He quotes one prompt for all of this [[c10]](#src-c10):

> I want a deeper version of this task, not a bigger one. [[c10]](#src-c10)

The prompt asks the model to name what a top professional would do, the rawest source material, the specific methods, and what besides the model or user would verify the result, and then to rewrite your prompt around those answers [[c10]](#src-c10). The fourth question matters most, because he advises an outside judge: models should not grade their own work [[c9]](#src-c9).

## Range: bring in more fields

Range means drawing on more fields than the task strictly needs, and AI makes multi-agent setups easier to run, which helps [[c11]](#src-c11). Three techniques follow [[c12]](#src-c12)[[c13]](#src-c13)[[c14]](#src-c14).

1. Replace nouns with verbs. A quarterly review becomes getting busy people to believe a cause-and-effect story and decide under uncertainty [[c12]](#src-c12).
2. Assemble a crew. For a deck use an analyst, a journalist and an editor, plus a motion and audio designer if it will be presented. For a red team, a group set to attack a plan and find its weaknesses, use a short seller and a forensic accountant [[c13]](#src-c13).
3. Avoid role-play. Ask the model to do what the professional does, not to write like them [[c14]](#src-c14).

The model needs a computer it can install software on and access to relevant data through MCP connectors, which are tools that let a model reach outside data and apps, or other means [[c14]](#src-c14). The same idea reaches beyond business. Terence Tao makes a related point about mathematics: AI-era work should reward exposition, community building and new directions, not only the first solver, and AI can help with all of these if used with more imagination than pointing an agent at open problems [[c26]](#src-c26).

## A worked example: the Planet Nine prompt

Nolan Koblischke, a University of Toronto astrophysics PhD student, gave a search that shows the ideas working together, with the caveats that came with it [[c21]](#src-c21)[[c24]](#src-c24).

| Move | What happened | Source |
|---|---|---|
| Very large goal | He asked Claude to find Planet Nine | [[c21]](#src-c21) |
| A fallback that counts | A new dwarf planet candidate would do | [[c21]](#src-c21) |
| Professional methods | Claude wrote search software, removed starlight and tested on artificial objects inserted into real images | [[c22]](#src-c22) |
| Outside check | A Subaru image not used for the orbit showed the object where predicted, and an MIT team independently reported it, per The Neuron | [[c23]](#src-c23) |

The result is a candidate, not a confirmed dwarf planet [[c24]](#src-c24). Its 700-900 km diameter is an estimate that depends on assumed reflectivity, and the source account was published by Anthropic, the company that makes Claude [[c24]](#src-c24). The Neuron adds that searching thousands of paths can produce convincing false positives, that independent observations and expert judgment are still needed, and that the object was not exclusively Claude's discovery [[c25]](#src-c25).

## Try it this week: a six-step exercise

1. Pick a task you already do regularly, and write the immediate goal and the goal that comes next [[c3]](#src-c3).
2. Run the deeper-version prompt on it and read the four answers [[c10]](#src-c10).
3. Make the goal specific and hard [[c17]](#src-c17), and state a fallback that still counts as success, as Koblischke did [[c21]](#src-c21).
4. Give the model the raw data and the tools it needs, or accept that the result will be thin [[c6]](#src-c6)[[c14]](#src-c14).
5. Name who or what besides you and the model will check the result [[c9]](#src-c9)[[c23]](#src-c23).
6. Run it on something you can verify, and watch for false positives before you trust a striking result [[c25]](#src-c25).

## When it goes wrong

Hard goals help until ability runs out or commitment lapses [[c18]](#src-c18). Vague requests such as "go make money" did not work for most businesses in 2026, by Rieseberg's account [[c5]](#src-c5). Striking results need independent checks, such as the separate MIT report of the same object [[c23]](#src-c23)[[c25]](#src-c25). Models should not grade their own work, so ask for an outside check before trusting a striking result [[c9]](#src-c9)[[c25]](#src-c25).

## Glossary

- Speed: doing the same task faster, which Rieseberg skips because it is well established [[c2]](#src-c2).
- Altitude: asking for what should happen next, beyond the immediate goal [[c3]](#src-c3).
- Depth: using the tools and methods of top professionals, not just their vocabulary [[c7]](#src-c7).
- Range: drawing on more fields than the task strictly needs [[c11]](#src-c11).
- Self-efficacy: the belief in one's own ability, which Rieseberg argues can be increased [[c15]](#src-c15).
- MCP connector: a tool that lets a model reach outside data and apps [[c14]](#src-c14).
- Churn: customers leaving, tested in Rieseberg's example against the belief that it is an onboarding problem [[c9]](#src-c9).
- Red team: a group set to attack a plan and find its weaknesses, staffed in his example by a short seller and a forensic accountant [[c13]](#src-c13).
- Effect size: a standard measure of how large a difference is, reported as .42 to .80 in the goal-setting review [[c17]](#src-c17).
- Outside judge: a check that is neither the model nor you, because models should not grade their own work [[c9]](#src-c9).

## Frequently asked questions

<details><summary>Is this the same as setting a huge goal for a coding agent?</summary>Related, but not the same. Rieseberg's tutorial covers work beyond code, and one Depth technique is to set an unreasonable goal and frame it as reasonable. <small>[[c8]](#src-c8)</small></details>
<details><summary>Do hard goals always work?</summary>No. The goal-setting review says performance levelled off or decreased when ability limits were reached or commitment lapsed. <small>[[c18]](#src-c18)</small></details>
<details><summary>Can I just tell the model to act like an expert?</summary>The tutorial advises against role-play. Ask the model to do what the professional does, not to write like them. <small>[[c14]](#src-c14)</small></details>
<details><summary>What do I need to prepare first?</summary>Relevant data and a computer the model can install software on. In the crash work that meant crash reports, a version-to-commit mapping and test machines. <small>[[c6]](#src-c6)[[c14]](#src-c14)</small></details>
<details><summary>Was the Planet Nine result confirmed?</summary>No. It is a candidate. The orbit was tested against an independent image and an MIT team reported the same object, but classification is unresolved. <small>[[c23]](#src-c23)[[c24]](#src-c24)</small></details>

## Slide deck

<iframe src="/assets/how-to-get-more-ambitious-with-ai-four-kinds-of-ambition-with-prompts-/deck.html" title="Slide deck: How to get more ambitious with AI: four kinds of ambition, with prompts and exercises" loading="lazy" style="width:100%;aspect-ratio:16/9;border:1px solid #C9CDE0"></iframe>

<p class="asset-actions"><a class="icon-btn" href="/assets/how-to-get-more-ambitious-with-ai-four-kinds-of-ambition-with-prompts-/deck.html" target="_blank" rel="noopener" aria-label="Open the slide deck" title="Open the slide deck"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a></p>

## Sources
- <span id="src-c1">[c1]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c2">[c2]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c3">[c3]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c4">[c4]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c5">[c5]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c6">[c6]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c7">[c7]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c8">[c8]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c9">[c9]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c10">[c10]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c11">[c11]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c12">[c12]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c13">[c13]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c14">[c14]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c15">[c15]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c16">[c16]</span> Company-stated: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
- <span id="src-c17">[c17]</span> Verified: https://home.ubalt.edu/tmitch/642/articles syllabus/locke pract goal setting 2002 am psy.pdf
- <span id="src-c18">[c18]</span> Verified: https://goal-lab.psych.umn.edu/orgpsych/2020/readings/5.%20Motivation/Locke%20&%20Latham%20(2002).pdf
- <span id="src-c19">[c19]</span> Verified: https://dev.matt-rickard.com/why-fast
- <span id="src-c20">[c20]</span> Verified: https://thehustle.co/11202020-projects
- <span id="src-c21">[c21]</span> Verified: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c22">[c22]</span> Verified: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c23">[c23]</span> Verified: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c24">[c24]</span> Verified: https://letsdatascience.com/news/claude-finds-bright-dwarf-planet-candidate-in-public-telescope-a83105f3
- <span id="src-c25">[c25]</span> Verified: https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/
- <span id="src-c26">[c26]</span> Verified: https://ai-tldr.dev/releases/terry-tao-math-2-0-oct06/

*AI-assisted. Every claim above is linked to a source.*
