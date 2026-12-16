export interface UpcycleIdea {
  title: string;
  description: string;
  materials: string[];
  steps: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimated_time: string;
  safety_notes: string;
}

export interface AnalysisResult {
  object_name: string;
  material: string;
  condition: string;
  suggestions: UpcycleIdea[];
  recycling_advice: string;
}

export type AppView = 'landing' | 'analyzer' | 'details' | 'about';

export function validateAnalysisResult(data: unknown): data is AnalysisResult {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;

  if (
    typeof candidate.object_name !== 'string' ||
    typeof candidate.material !== 'string' ||
    typeof candidate.condition !== 'string' ||
    typeof candidate.recycling_advice !== 'string' ||
    !Array.isArray(candidate.suggestions) ||
    candidate.suggestions.length === 0
  ) {
    return false;
  }

  return candidate.suggestions.every((item) => {
    if (!item || typeof item !== 'object') return false;
    const s = item as Record<string, unknown>;
    return (
      typeof s.title === 'string' &&
      typeof s.description === 'string' &&
      Array.isArray(s.materials) &&
      s.materials.every((m) => typeof m === 'string') &&
      Array.isArray(s.steps) &&
      s.steps.every((st) => typeof st === 'string') &&
      (s.difficulty === 'Easy' || s.difficulty === 'Medium' || s.difficulty === 'Hard') &&
      typeof s.estimated_time === 'string' &&
      typeof s.safety_notes === 'string'
    );
  });
}
