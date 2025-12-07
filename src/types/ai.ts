// AI Integration types

export interface AIRefinementRequest {
  text: string;
  context: {
    processType?: string;
    industry?: string;
    stepNumber: number;
  };
}

export interface AIRefinementResponse {
  refinedText: string;
  confidence: number;
  suggestion: string;
}

export interface MissingStepSuggestion {
  insertAfterStep: number;
  name: string;
  description: string;
  rationale: string;
  confidence: number;
}

export interface MissingStepsRequest {
  processName: string;
  processDescription: string;
  processType?: string;
  steps: Array<{
    stepNumber: number;
    name: string;
    description: string;
    role?: string;
  }>;
}

export interface MissingStepsResponse {
  suggestions: MissingStepSuggestion[];
}

export interface HandoffDetection {
  stepNumber: number;
  implicitHandoffText: string;
  suggestedTargetRole: string;
  confidence: number;
}

export interface HandoffDetectionRequest {
  steps: Array<{
    stepNumber: number;
    description: string;
    roleId?: string;
    roleName?: string;
  }>;
  roles: Array<{
    id: string;
    name: string;
  }>;
}

export interface HandoffDetectionResponse {
  handoffs: HandoffDetection[];
}

export interface ProcessTypeClassification {
  type: string;
  confidence: number;
}
