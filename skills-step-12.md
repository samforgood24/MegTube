---
name: step-12-animate-and-transition
description: "Operate animate and transition in MaxTube Studio 8.0."
---

# Animate and transition

## Inputs, operation and outputs

The continuous-master path groups up to eight clips per transition graph and uses 0.24-second overlap with outgoing video padding. Audio stays anchored to narration.

## Validation and recovery

Inspect a transition beyond clip 18. The legacy audio path has different fallback behavior.

## Implementation

`src/video_compositor.py:113` · search `transitions_`

[Version router](SKILL.md)
