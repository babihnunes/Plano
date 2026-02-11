
export interface PlanItem {
  id: string;
  title: string;
  activities: string[];
}

export interface PlanSection {
  title: string;
  subtitle: string;
  objective: string;
  days: PlanItem[];
}

export enum TabType {
  KIDS = 'kids',
  COUPLE = 'couple',
}

export interface GeminiDateIdea {
  title: string;
  description: string;
  budget: string;
  estimatedTime: string;
}
