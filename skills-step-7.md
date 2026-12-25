---
name: step-07-choose-format-and-model
description: "Operate choose format and model in MaxTube Studio 8.0."
---

# Choose format and model

## Inputs, operation and outputs

Step 7 selects media type, model, variants and delay. Known reference durations up to 60s map to 9:16; longer maps to 16:9.

## Validation and recovery

Check the actual selected Flow model. Image-only dispatch excludes provider video.

## Implementation

`web/app.js:985` · search `function studioAspect`

[Version router](SKILL.md)
