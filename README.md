# Stable Audio Open (medot-plugin-stable-audio)

Generates sound effects (SE) and ambient soundscapes (BGS) locally via ComfyUI native Stable Audio Open 1.0 nodes (`ConditioningStableAudio` + `EmptyLatentAudio`).

## Required Native ComfyUI Nodes
- `UNETLoader`
- `CLIPLoader`
- `VAELoader`
- `CLIPTextEncode`
- `ConditioningStableAudio`
- `EmptyLatentAudio`
- `KSampler`
- `VAEDecodeAudio`
- `SaveAudio`

## Release
Push a version tag (e.g. `v0.1.0`) or dispatch the `Release Plugin` workflow to publish into `Little-Princess-Studio/medot-official-plugin-registry`.
