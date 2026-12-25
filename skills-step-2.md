---
name: step-02-build-script-packaging
description: "Operate build script packaging in MaxTube Studio 8.0."
---

# Build script packaging

## Inputs, operation and outputs

Build angle, title up to 100 characters, description, tags and thumbnail brief from accepted scene narration. Review Step 2 and the saved metadata.

## Validation and recovery

Invalidate dependent packaging on edits and regenerate from the revised narration. Do not use the legacy brainstorm as final copy.

## Verification and recovery

Generate or validate narration in Step 3 first. Step 2 shows the resulting title, description, tags and thumbnail prompt. A failed packaging response keeps the step pending.

## Implementation

`src/competitor_engine.py:1095` · search `def package_from_narration`

[Version router](SKILL.md)
