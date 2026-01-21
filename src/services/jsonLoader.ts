/// File: src/services/jsonLoader.ts
import rootGuidesData from '../../assets/guides.json';
import hospitalsData from '../../assets/hospitals.json';
import { Guide, Hospital, GuideStep } from '../types/models';

function normalizeGuide(raw: any): Guide {
  const id =
    raw.id ||
    (raw.title ? raw.title.toString().toLowerCase().replace(/\s+/g, '-') : `guide-${Date.now()}`);
  const title = raw.title || raw.name || 'Untitled';
  const summary = raw.summary || raw.overviewText || '';
  const category = raw.category || 'Basic';
  const keywords = raw.keywords || [];
  const whenToUse = raw.whenToUse || [];

  const rawSteps = Array.isArray(raw.steps) ? raw.steps : [];
  const steps: GuideStep[] = rawSteps.map((s: any, idx: number) => {
    if (typeof s === 'string') {
      return { stepNumber: idx + 1, shortTitle: s, description: s };
    }
    // object step
    return {
      stepNumber: s.stepNumber || idx + 1,
      shortTitle: s.shortTitle || s.title || `Step ${idx + 1}`,
      title: s.title,
      description: s.description || s.shortTitle || '',
      image: s.image,
    };
  });

  return {
    id,
    title,
    summary,
    overviewText: raw.overviewText || raw.summary || '',
    category,
    keywords,
    whenToUse,
    steps,
  };
}

export async function loadGuides() {
  try {
    const data = await import('../assets/guides.json');
    return (data as any).default ?? data;
  } catch (e) {
    console.warn('Failed to load guides.json', e);
    return [];
  }
}

export async function loadHospitals(): Promise<Hospital[]> {
  return hospitalsData as Hospital[];
}
