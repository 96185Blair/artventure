// Curriculum Module Types
export interface Module {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'palette' | 'trending-up' | 'users' | 'shield';
  color: string;
}

// AI Generator Types
export interface BusinessIdea {
  conceptName: string;
  valueProposition: string;
  revenueModel: string;
  marketingHook: string;
}

export interface IdeaRequest {
  artForm: string;
  passion: string;
  targetAudience: string;
}

// Chart Data Types
export interface ImpactData {
  year: string;
  graduates: number;
  businessesLaunched: number;
  avgRevenue: number;
}