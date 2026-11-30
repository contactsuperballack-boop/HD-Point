---
title: "Allenai releases Olmicro language models on November 30, 2026"
summary: "Allenai releases the Olmicro suite of five open base language models with hybrid architectures in the United States."
description: "Allenai releases the Olmicro suite of five open base language models with hybrid architectures in the United States."
style: launch
date: 2026-11-30T18:02:42.490Z
type: model_launch
region: "United States"
sponsored: false
draft: true
verified: 0
stated: 7
topic: ai
home: true
assets: [hero, deck, report]
read: 1
image: "/assets/allenai-releases-olmicro-language-models-on-november-30-2026/thumb.svg"
---

![Key figure: 5 models, open base models suite](/assets/allenai-releases-olmicro-language-models-on-november-30-2026/thumb.svg)

> **Key takeaways**
> - Allenai released Olmicro, a suite of five fully open base language models ranging from 275 million to 2.7 billion parameters, on November 30, 2026 [[c1]](#src-c1).
> - Developers can use all five models to handle context lengths of up to 64K tokens [[c2]](#src-c2).
> - Pretraining the smallest model, Olmicro 275M, takes about a day on a single eight-GPU NVIDIA B300 node [[c4]](#src-c4).

## Why it matters

Allenai released Olmicro on November 30, 2026, as a suite of five fully open base language models ranging from 275 million to 2.7 billion parameters [[c1]](#src-c1). Working with long inputs often demands high memory resources in language models [[c2]](#src-c2).

## What it does

### Hybrid architecture and context length

All five Olmicro models support context lengths of up to 64K tokens, and their hybrid architecture reduces the memory required to work with long inputs [[c2]](#src-c2). The models share a hybrid architecture that combines 80 percent recurrent Gated DeltaNet layers with 20 percent full-attention layers [[c3]](#src-c3). At 65,536 tokens, Allenai estimates that Olmicro 2.7B requires just 1.55 gibibytes of context memory, roughly a fifth of what an equivalent all-attention model would require [[c7]](#src-c7).

### Training and evaluation

Pretraining the smallest model, Olmicro 275M, takes about a day on a single eight-GPU NVIDIA B300 node [[c4]](#src-c4). Training Olmicro 2.7B takes about a week on 16 such nodes [[c5]](#src-c5). Olmicro 2.7B averages 56.5 across OlmoBaseEval's five task clusters, roughly matching SmolLM3 3B at 56.7 while using less than half the training tokens [[c6]](#src-c6).

## Slide deck

<iframe src="/assets/allenai-releases-olmicro-language-models-on-november-30-2026/deck.html" title="Slide deck: Allenai releases Olmicro language models on November 30, 2026" loading="lazy" style="width:100%;aspect-ratio:16/9;border:1px solid #C9CDE0"></iframe>

<p class="asset-actions"><a class="icon-btn" href="/assets/allenai-releases-olmicro-language-models-on-november-30-2026/deck.html" target="_blank" rel="noopener" aria-label="Open the slide deck" title="Open the slide deck"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a></p>

## Full report

[Open the report](/assets/allenai-releases-olmicro-language-models-on-november-30-2026/report.html). Use the button on that page to print or save it as a PDF. [Download the PDF](/assets/allenai-releases-olmicro-language-models-on-november-30-2026/report.pdf)

## Sources
- <span id="src-c1">[c1]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro
- <span id="src-c2">[c2]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro
- <span id="src-c3">[c3]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro
- <span id="src-c4">[c4]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro
- <span id="src-c5">[c5]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro
- <span id="src-c6">[c6]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro
- <span id="src-c7">[c7]</span> Company-stated: https://huggingface.co/blog/allenai/olmicro

*AI-assisted. Every claim above is linked to a source.*
