export interface GuideStep {
  stepNumber: number;
  shortTitle?: string;
  title?: string;
  description: string;
  image?: string;
}

export interface Guide {
  id: string;
  title: string;
  summary?: string;
  overviewText?: string;
  category?: string;
  keywords?: string[];
  whenNotToUse?: string[];
  videoText?: string;
  videoIds?: (string | number)[];
  quiz?: { q?: string; a?: string }[];
  whenToUse?: string[];
  steps: GuideStep[];
}

export interface Hospital {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  services?: string[];
  location?: { lat: number; lng: number };
}

export interface Incident {
  id: string;
  type: string;
  notes?: string;
  date: string;
}

export interface MedicalProfile {
  name: string;
  bloodType?: string;
  allergies?: string[];
  conditions?: string[];
  emergencyContact?: { name: string; phone: string };
}
