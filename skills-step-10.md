---
name: step-10-align-timeline
description: "Operate align timeline in MaxTube Studio 8.0."
---

# Align timeline

## Inputs, operation and outputs

Review scene order, measured cut times and visual paths. Preserve start_time and end_time for preferred continuous master assembly.

## Validation and recovery

Regenerate timing when audio changes instead of retaining the old offsets.

## Implementation

`web/app.js:3059` · search `function populateTimelineMerger`

[Version router](SKILL.md)
