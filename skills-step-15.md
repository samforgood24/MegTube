---
name: step-15-verify-delivery
description: "Operate verify delivery in MaxTube Studio 8.0."
---

# Verify delivery

## Inputs, operation and outputs

Inspect the actual master, cover, metadata, script and subtitle files. Confirm the saved packaging and probe duration and streams.

## Validation and recovery

A valid encode can still have unrelated media, absent tags or unusable narration. Publishing requires a separate action.

## Implementation

`src/final_exporter.py:128` · search `def finalize_export`

[Version router](SKILL.md)
