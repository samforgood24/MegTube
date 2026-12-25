---
name: step-11-apply-effects
description: "Operate apply effects in MaxTube Studio 8.0."
---

# Apply effects

## Inputs, operation and outputs

Render uses visual_effect and letterbox to configure the filter graph. Keep grading and transition choices separate.

## Validation and recovery

A short clean-preset comparison helps isolate color, overlay or framing problems.

## Implementation

`src/video_compositor.py:1111` · search `Visual Effects`

[Version router](SKILL.md)
