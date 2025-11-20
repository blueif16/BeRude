
export interface AppSettings {
  intensity: 'Mild' | 'Moderate' | 'Aggressive' | 'Ultra';
  addOpener: boolean;
  addEnding: boolean;
  includeChallenges: boolean;
  autoRefresh: boolean;
  refreshInterval: number;
}

export interface TransformationResult {
  original: string;
  transformed: string;
  stats: {
    originalChars: number;
    originalWords: number;
    finalChars: number;
    reductionPercentage: number;
    estimatedTokens: number;
  };
}

export interface ResearchPaper {
  year: string;
  badge: string;
  title: string;
  authors: string;
  keyFinding: string;
  link: string;
}

export interface HumanContext {
  platform: string;
  relationship: string;
  tone: string;
  intensity: number;
}

export interface FlameExample {
  platform: string;
  theySaid: string;
  weSaid: string;
  stats: {
    tone: string;
    intensity: number;
    upvotes: number;
  };
}
