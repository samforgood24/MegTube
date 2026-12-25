---
name: step-08-dispatch-via-flow
description: "Operate dispatch via flow in MaxTube Studio 8.0."
---

# Dispatch via Flow

## Inputs, operation and outputs

Batch provides jobs and project_title, with append, model, aspect_ratio and variants available. Match results to project and scene; acknowledgement only means queued.

## Reuse saved clips

In Web Studio, choose **Use existing MP4 clips** under **Scene output**. Select one readable MP4 per scene, up to 180 MiB each, and click **Import and verify clips**. This path uses the local upload and scene-audit endpoints. It requires a clip for every current scene and does not submit Flow jobs. After a scene, voiceover or format change, verify the clips again. If a file is missing or the audit rejects it, return to Step 8 and select a replacement.

## Validation and recovery

Inspect actual Flow results and active jobs before retrying. Check companion pairing and quota.

## Implementation

`src/extension_bridge.py:835` · search `/api/queue_all_jobs`

[Version router](SKILL.md)
