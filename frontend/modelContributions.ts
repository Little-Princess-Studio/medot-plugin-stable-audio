import type { ModelContribution } from '@core/modelManagement/contracts';

export const STABLE_AUDIO_MODEL_CONTRIBUTIONS: readonly ModelContribution[] = [
  {
    id: 'audio.stable-audio-open.local',
    groupId: 'audio.stable-audio',
    groupLabel: 'Stable Audio Open 1.0',
    label: 'Stable Audio Open',
    description: 'Local ComfyUI Stable Audio Open 1.0 sound effects (SE) & background ambience (BGS) generation.',
    capability: 'audio',
    connection: 'comfyui',
    provider: 'comfyui',
    model: 'stable-audio-open-1.0',
    requiredNodes: ["UNETLoader","CLIPLoader","VAELoader","CLIPTextEncode","ConditioningStableAudio","EmptyLatentAudio","KSampler","VAEDecodeAudio","SaveAudio"],
    execution: 'available'
  }
];
