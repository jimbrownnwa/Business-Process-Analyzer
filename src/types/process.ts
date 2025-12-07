// TypeScript types for Business Process Documentation Tool

export interface ProcessWizardState {
  currentStep: number;
  processData: {
    name: string;
    description: string;
    processType?: string;
    industry?: string;
    complexity?: string;
  };
  steps: ProcessStepInput[];
  roles: RoleInput[];
  aiContext: AIContext;
}

export interface ProcessStepInput {
  id: string; // temp ID for frontend
  stepNumber: number;
  name: string;
  description: string;
  roleId?: string;
  duration?: string;
  resources?: string;
  dependsOn: string[];
  aiSuggestions?: AISuggestion[];
}

export interface RoleInput {
  id: string;
  name: string;
  department?: string;
}

export interface AIContext {
  processType?: string;
  industry?: string;
  currentStepCount: number;
  identifiedRoles: string[];
  lastRefinementTimestamp?: Date;
}

export interface AISuggestion {
  type: 'refinement' | 'missing_step' | 'handoff' | 'dependency';
  content: string;
  confidence: number;
  applied: boolean;
}

// API Response types
export interface ProcessResponse {
  id: string;
  name: string;
  description: string;
  processType?: string;
  industry?: string;
  complexity?: string;
  steps: ProcessStepResponse[];
  roles: RoleResponse[];
  aiRefinementCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProcessStepResponse {
  id: string;
  stepNumber: number;
  name: string;
  description: string;
  roleId?: string;
  role?: RoleResponse;
  duration?: string;
  resources?: string;
  dependsOn: string[];
  originalText?: string;
  aiRefinedText?: string;
  aiSuggestions?: any;
  createdAt: string;
  updatedAt: string;
}

export interface RoleResponse {
  id: string;
  name: string;
  department?: string;
  createdAt: string;
}

// Form validation schemas (used with Zod)
export interface BasicInfoFormData {
  name: string;
  description: string;
  processType?: string;
  industry?: string;
}

export interface RoleFormData {
  roles: Array<{
    name: string;
    department?: string;
  }>;
}

export interface ProcessStepFormData {
  name: string;
  description: string;
  roleId?: string;
  duration?: string;
  resources?: string;
  dependsOn?: string[];
}
