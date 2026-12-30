import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';
import { STABLE_AUDIO_MODEL_CONTRIBUTIONS } from './modelContributions';

export default async function registerStableAudioPlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-stable-audio',
    name: 'Stable Audio Open',
    version: '0.1.0',
    author: 'Medot Team',
    category: 'custom',
    contributes: { models: [...STABLE_AUDIO_MODEL_CONTRIBUTIONS] }
  }, new Map(), new Map());
  if (registered) {
    registerGenerationAdapters('generation-stable-audio', [
      {
        id: 'stable-audio-local',
        provider: 'comfyui',
        model: 'stable-audio-open-1.0',
        sizes: ["2s","5s","8s","15s","30s","47s"],
        referenceCount: 0
      }
    ]);
  }
  return registered;
}
