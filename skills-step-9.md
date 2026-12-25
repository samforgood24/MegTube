---
name: step-09-audit-assets
description: "Operate audit assets in MaxTube Studio 8.0."
---

# Audit assets

## Inputs, operation and outputs

Use strict Web audit with current asset_project and scenes. Resolve project-scoped readable visuals. The render route independently rejects missing visuals with 409.

## Validation and recovery

Regenerate or import only the missing current-project scenes. Legacy fallback stills are not release assets.

## Implementation

`src/autonomous_brain.py:83` · search `def resolve_and_heal_scene_cards`

[Version router](SKILL.md)
