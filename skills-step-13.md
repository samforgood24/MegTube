---
name: step-13-mix-sound-and-captions
description: "Operate mix sound and captions in MaxTube Studio 8.0."
---

# Mix sound and captions

## Inputs, operation and outputs

Music ducks beneath narration using threshold .025, ratio 6, attack 30ms and release 420ms. Inspect the caption timing and requested optional sound effects.

## Validation and recovery

If music is unavailable or mismatched, choose an approved track or mute. Verify the saved mix and captions.

## Implementation

`src/video_compositor.py:1074` · search `sidechaincompress`

[Version router](SKILL.md)
