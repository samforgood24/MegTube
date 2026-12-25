---
name: step-05-synthesize-narration
description: "Operate synthesize narration in MaxTube Studio 8.0."
---

# Synthesize narration

## Inputs, operation and outputs

Provide ordered scenes, project, voice, language, tts_engine, emotion and rate. Receive scene WAV references, measured timing and master audio. With enforce_pacing, the total permits ±10% and individual cuts 3.95–8.05 seconds.

## Validation and recovery

Check provider/voice availability and regenerate after changing the narration or pace.

## Implementation

`src/extension_bridge.py:1264` · search `/api/generate_voice`

[Version router](SKILL.md)

## Default English narration timing

If the default engine produces audio that fails the timing gate, Web Studio tests Windows SAPI5 once. The master track identifies this fallback. Both attempts must satisfy the same total-duration and per-scene duration checks. If both fail, adjust narration or pace and retry. The project keeps its original planned durations across retries.
