export type SubsystemId = 'all' | 'power-cpu' | 'memory' | 'expansion' | 'storage' | 'chipset-io';

export interface SubsystemMeta {
  id: SubsystemId;
  label: string;
  shortLabel: string;
  color: string;
  darkColor: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
}

export interface SpecRow {
  label: string;
  value: string;
  isMono?: boolean;
}

export interface MotherboardPart {
  id: string;
  number: string;
  nameAr: string;
  nameEn: string;
  shortTag: string;
  subsystem: Exclude<SubsystemId, 'all'>;
  summary: string;
  description: string;
  howItWorks: string;
  keyFunctions: string[];
  specs: SpecRow[];
  connections: string[];
  troubleshooting: {
    symptom: string;
    cause: string;
    solution: string;
  }[];
  proTip: string;
  markerX: number;
  markerY: number;
}

export interface RearIOPort {
  id: string;
  nameAr: string;
  nameEn: string;
  code: string;
  colorHex: string;
  speed: string;
  purpose: string;
  notes: string;
}

export type PCCategoryId = 'all' | 'processing' | 'memory-storage' | 'power-cooling' | 'chassis-io';

export interface PCComponentItem {
  id: string;
  nameAr: string;
  nameEn: string;
  category: Exclude<PCCategoryId, 'all'>;
  categoryLabel: string;
  accentColor: string;
  image?: string;
  imageCaption?: string;
  iconName: string;
  roleBadge: string;
  shortSummary: string;
  detailedIntro: string;
  internalArchitecture: {
    title: string;
    detail: string;
  }[];
  keyMetrics: {
    metric: string;
    token: string;
    explanation: string;
  }[];
  typesOrGenerations: {
    name: string;
    specs: string;
    bestFor: string;
  }[];
  compatibilityTips: string[];
  commonIssues: {
    issue: string;
    diagnosis: string;
  }[];
  quickSpecs: SpecRow[];
}

export interface SimStep {
  id: number;
  title: string;
  subtitle: string;
  code: string;
  duration: string;
  activeNodes: string[];
  activeEdges: string[];
  description: string;
  technicalNote: string;
}

export interface QuizQuestion {
  id: number;
  difficulty: 'أساسي' | 'متوسط' | 'متقدم';
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GlossaryTerm {
  term: string;
  fullName: string;
  arabicName: string;
  category: string;
  definition: string;
  example?: string;
}
