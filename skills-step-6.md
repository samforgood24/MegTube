---
name: step-06-prepare-scene-prompts
description: "Operate prepare scene prompts in MaxTube Studio 8.0."
---

# Prepare scene prompts

## Inputs, operation and outputs

Formulate from narration, style, character and environment anchors, format and aspect. Review one prompt for each scene before dispatch.

## Validation and recovery

Repair the specific prompt or anchors when continuity drifts. A prompt is not a saved visual.

## Implementation

`src/extension_bridge.py:1203` · search `/api/generate_prompts`

[Version router](SKILL.md)
