---
name: step-04-partition-storyboard
description: "Operate partition storyboard in MaxTube Studio 8.0."
---

# Partition storyboard

## Inputs, operation and outputs

Target words = seconds × 140/60, with ±10% tolerance. Reject duplicate normalized passages. Planned cut = cut words × target seconds / total script words. Minimize the sum of squared deviation from six seconds with complete-sentence cuts between four and eight seconds.

## Validation and recovery

Adjust sentence lengths or target if no partition exists. Planned durations are not measured speech.

## Implementation

`src/competitor_engine.py:812` · search `def plan_narration_scenes`

[Version router](SKILL.md)
