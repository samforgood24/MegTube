---
name: step-03-write-narration
description: "Operate write narration in MaxTube Studio 8.0."
---

# Write narration

## Inputs, operation and outputs

Give the Web endpoint duration in seconds, language, source context and approved_script when supplying text. A configured provider can write a draft. It returns script, scenes and packaging.

## Validation and recovery

A 422 means script or provider validation failed. Fix the reason rather than reusing text to fill time.

## Verification and recovery

URL intake selects the source duration. The writer uses timed source speech as factual input and emits narration only. Remove explicit title lines and rerun if duration, duplicate or sentence-cut validation fails.

## Implementation

`src/extension_bridge.py:1089` · search `/api/rewrite_script`

[Version router](SKILL.md)
