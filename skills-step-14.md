---
name: step-14-render-local-master
description: "Operate render local master in MaxTube Studio 8.0."
---

# Render local master

## Inputs, operation and outputs

Submit scoped scenes, audio, approved metadata, aspect ratio, renderer, format and mix controls. The route validates assets and invokes the renderer. Vertical extras are separate options.

## Validation and recovery

Read the returned error. Never treat an in-progress display or a placeholder as a completed master.

## Implementation

`src/extension_bridge.py:1334` · search `/api/render_video`

[Version router](SKILL.md)
