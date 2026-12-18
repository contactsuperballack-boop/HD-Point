---
title: "Nvidia releases Nemotron 3.5 Transcribe audio model"
summary: "Nvidia released the 30-billion parameter Nemotron 3.5 Transcribe model for multilingual transcription and translation."
description: "Nvidia released the 30-billion parameter Nemotron 3.5 Transcribe model for multilingual transcription and translation."
style: launch
date: 2026-12-18T11:52:49.430Z
type: product_launch
region: ""
sponsored: false
draft: true
verified: 8
stated: 0
topic: ai
home: true
assets: [hero, motion, chart, infographic, deck]
read: 1
image: "/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/thumb.svg"
---

![Key figure: 19.9%, WER reduction with Arabic instruction](/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/thumb.svg)

> **Key takeaways**
> - Nvidia Corp. released the open artificial intelligence model named NVIDIA Nemotron 3.5 Transcribe for multilingual audio transcription and translation [[c3]](#src-c3).
> - Developers can use the model with an open data pipeline for fine-tuning [[c3]](#src-c3).
> - The model features 30 billion parameters, with 4 billion active parameters [[c4]](#src-c4).

## Why it matters
Nvidia Corp. released an open artificial intelligence model for multilingual audio transcription and translation, along with an open data pipeline for fine-tuning NVIDIA Nemotron 3.5 Transcribe [[c3]](#src-c3). The public manifest covers 463,062 hours across 48 languages and 16 source corpora, which is an increase from 25 languages in Granary v1 [[c8]](#src-c8).

## What it does
### Architecture and processing
Nvidia Nemotron 3.5 Transcribe is an open-weight, 30-billion parameter mixture-of-experts model with 4 billion active parameters [[c4]](#src-c4). Nvidia stated that a Blackwell Server Edition GPU with NVFP4 precision and one-quarter model compression processes 100 hours of audio in under three minutes [[c5]](#src-c5).

### Accuracy and testing
According to the company, Transcribe hits an error rate of 30.8% out of the box, which can be reduced to 20.8% with careful prompting [[c6]](#src-c6). Fine-tuned for specialized work on the Eka Care Indian medical speech benchmark, the model hit an 11.8% word error rate [[c7]](#src-c7). On the 6,189-clip SADA test set, the word error rate was 19.9% lower with the Arabic instruction [[c1]](#src-c1). The manifests used in this evaluation contain 46,757 clips, which is roughly 60 hours of audio [[c2]](#src-c2).

![Infographic summarising: On the 6,189-clip SADA test set, NVIDIA Nemotron 3.5 Transcribe’s word error rate WER was 19.9% lower with the Arabic instruction. The manifests used in this evaluation contain 46,757 clips, roughly 60 hours of audio. Nvidia Corp. today released a leaderboard-winning open ar](/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/infographic.svg)

<p class="asset-actions"><a class="icon-btn" href="/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/infographic.svg" target="_blank" rel="noopener" aria-label="Open the infographic" title="Open the infographic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a><a class="icon-btn" href="/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/infographic.png" download aria-label="Download the infographic as PNG" title="Download PNG"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg></a></p>

![Chart of the figures in this post](/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/chart.svg)

![Key figures from this post, animated](/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/motion.svg)

## Slide deck

<iframe src="/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/deck.html" title="Slide deck: Nvidia releases Nemotron 3.5 Transcribe audio model" loading="lazy" style="width:100%;aspect-ratio:16/9;border:1px solid #C9CDE0"></iframe>

<p class="asset-actions"><a class="icon-btn" href="/assets/nvidia-releases-nemotron-3-5-transcribe-audio-model/deck.html" target="_blank" rel="noopener" aria-label="Open the slide deck" title="Open the slide deck"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a></p>

## Sources
- <span id="src-c1">[c1]</span> Verified: https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts
- <span id="src-c2">[c2]</span> Verified: https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts
- <span id="src-c3">[c3]</span> Verified: https://siliconangle.com/2026/10/28/nvidia-releases-all-in-one-adaptable-nemotron-3-5-audio-transcription-and-translation-model/
- <span id="src-c4">[c4]</span> Verified: https://siliconangle.com/2026/10/28/nvidia-releases-all-in-one-adaptable-nemotron-3-5-audio-transcription-and-translation-model/
- <span id="src-c5">[c5]</span> Verified: https://siliconangle.com/2026/10/28/nvidia-releases-all-in-one-adaptable-nemotron-3-5-audio-transcription-and-translation-model/
- <span id="src-c6">[c6]</span> Verified: https://siliconangle.com/2026/10/28/nvidia-releases-all-in-one-adaptable-nemotron-3-5-audio-transcription-and-translation-model/
- <span id="src-c7">[c7]</span> Verified: https://siliconangle.com/2026/10/28/nvidia-releases-all-in-one-adaptable-nemotron-3-5-audio-transcription-and-translation-model/
- <span id="src-c8">[c8]</span> Verified: https://siliconangle.com/2026/10/28/nvidia-releases-all-in-one-adaptable-nemotron-3-5-audio-transcription-and-translation-model/

*AI-assisted. Every claim above is linked to a source.*
