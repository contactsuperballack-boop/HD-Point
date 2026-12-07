---
title: "Hugging Face Introduces Harness Adapters to Specialize Open Models"
summary: "Hugging Face introduces harness adapters, allowing the Inkling 2 Mini Pi adapter to solve 70.8% of tasks on Terminal-Bench 2.1."
description: "Hugging Face introduces harness adapters, allowing the Inkling 2 Mini Pi adapter to solve 70.8% of tasks on Terminal-Bench 2.1."
style: landscape
date: 2026-12-07T18:09:19.292Z
type: ecosystem
region: ""
sponsored: false
draft: true
verified: 1
stated: 4
topic: ai
home: true
assets: [hero, chart, motion, infographic, report]
read: 2
image: "/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/thumb.svg"
---

![Key figure: 70.8%, adapter pass rate](/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/thumb.svg)

> **Key takeaways**
> - Open models increase task resolution rates using harness adapters on benchmarks like Terminal-Bench 2.1 [[c1]](#src-c1).
> - Performance gains concentrate in tool-calling efficiency and task pass rates [[c2]](#src-c2).
> - The evidence relies on company-stated and verified test evaluations [c1, c5].

## The landscape shift: 2 short paragraphs.
Hugging Face introduces harness adapters to specialize open models for specific evaluation environments [[c1]](#src-c1). Tests on benchmarks show measurable changes in task success and resource usage [c1, c2].

## What is being built: one ### subheading per theme (for example voice and language, agriculture and climate, credit and risk, health, infrastructure). Under each, one bullet per company, each ending in its claim marker.

### Model Performance
- On Terminal-Bench 2.1, the Inkling 2 Mini Pi adapter solved 70.8% of the 89 tasks in at least one of three attempts, compared with 56.2% for the base model [[c1]](#src-c1).
- With a four-hour limit, the base model caught up to a similar pass rate, but the adapter still solved the same tasks using 38% fewer output tokens and 22% fewer tool calls [[c2]](#src-c2).
- Given two hours per attempt on the 50 SWE-bench Pro hard tasks in the comparison, the adapter solved 42 tasks in at least one of three tries, compared with 36 for the base model [[c3]](#src-c3).
- In Figure 3, 17.1% of scored tasks failed on every GLM-5.3 attempt, and 36.5% passed every time [[c4]](#src-c4).
- Qwen3.8-27B scores 39% pass@1 on Terminal-Bench 2.1 under Pi and uses about 2.9K tokens per task; a LoRA trained inside that harness reaches 55% at 1.5K tokens, mainly by calling fewer tools and succeeding on the first attempt [[c5]](#src-c5).

## Where the activity is: a Markdown table of markets or hubs. The last column holds the claim markers.

| Benchmark | Model | Result | Source |
| --- | --- | --- | --- |
| Terminal-Bench 2.1 | Inkling 2 Mini Pi adapter | 70.8% solved | [[c1]](#src-c1) |
| SWE-bench Pro hard tasks | Adapter | 42 tasks solved | [[c3]](#src-c3) |
| Terminal-Bench 2.1 | GLM-5.3 | 17.1% failed tasks | [[c4]](#src-c4) |
| Terminal-Bench 2.1 | Qwen3.8-27B | 39% pass@1 | [[c5]](#src-c5) |

## Limits of the data: what the figures cover and what they do not (only from claims).
The figures cover specific test runs on Terminal-Bench 2.1 and SWE-bench Pro hard tasks using designated time limits and attempt counts [c1, c2, c3, c4, c5]. The data does not cover performance outside these specific benchmarks and model configurations [c1, c3, c5].

## What comes next: only from claims.
Future evaluations will continue testing adapter efficiency and token reduction on benchmark tasks [c2, c5].

![Infographic summarising: On Terminal-Bench 2.1, the Inkling 2 Mini Pi adapter solved 70.8% of the 89 tasks in at least one of three attempts, compared with 56.2% for the base model. With a four-hour limit, the base model caught up to a similar pass rate, but the adapter still solved the same tasks u](/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/infographic.svg)

<p class="asset-actions"><a class="icon-btn" href="/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/infographic.svg" target="_blank" rel="noopener" aria-label="Open the infographic" title="Open the infographic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a><a class="icon-btn" href="/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/infographic.png" download aria-label="Download the infographic as PNG" title="Download PNG"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg></a></p>

![Chart of the figures in this post](/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/chart.svg)

![Key figures from this post, animated](/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/motion.svg)

## Full report

[Open the report](/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/report.html). Use the button on that page to print or save it as a PDF. [Download the PDF](/assets/hugging-face-introduces-harness-adapters-to-specialize-open-models/report.pdf)

## Sources
- <span id="src-c1">[c1]</span> Company-stated: https://huggingface.co/blog/harness-adapters-for-all
- <span id="src-c2">[c2]</span> Company-stated: https://huggingface.co/blog/harness-adapters-for-all
- <span id="src-c3">[c3]</span> Company-stated: https://huggingface.co/blog/harness-adapters-for-all
- <span id="src-c4">[c4]</span> Company-stated: https://huggingface.co/blog/harness-adapters-for-all
- <span id="src-c5">[c5]</span> Verified: https://www.infoq.com/news/2026/12/huggingface-harness-adapters/

*AI-assisted. Every claim above is linked to a source.*
