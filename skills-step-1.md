---
name: step-01-ingest-reference
description: "Operate ingest reference in MaxTube Studio 8.0."
---

# Ingest reference

## Inputs, operation and outputs

Use Scrape Intel with a YouTube URL. Web Studio sends script_first=true. Source facts, captions, sampled frames and description_summary are separate evidence.

## Validation and recovery

If captions are unavailable, label notes or supply narration. Compare reported duration with the YouTube player and retain any discrepancy.

## Verification and recovery

Check the source language and compare the first, middle and last spoken sections before continuing. Replace unavailable captions with a verified transcript in Step 3. Description and tags remain reference metadata.

## Implementation

`src/extension_bridge.py:961` · search `/api/scrape_youtube`

[Version router](SKILL.md)
