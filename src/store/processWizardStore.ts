import { create } from 'zustand';
import { ProcessWizardState, ProcessStepInput, RoleInput } from '@/types/process';

interface WizardStore extends ProcessWizardState {
  setCurrentStep: (step: number) => void;
  updateProcessData: (data: Partial<ProcessWizardState['processData']>) => void;
  addRole: (role: RoleInput) => void;
  updateRole: (id: string, role: Partial<RoleInput>) => void;
  removeRole: (id: string) => void;
  addStep: (step: ProcessStepInput) => void;
  updateStep: (id: string, step: Partial<ProcessStepInput>) => void;
  removeStep: (id: string) => void;
  reorderSteps: (startIndex: number, endIndex: number) => void;
  reset: () => void;
}

const initialState: ProcessWizardState = {
  currentStep: 0,
  processData: {
    name: '',
    description: '',
    processType: '',
    industry: '',
  },
  steps: [],
  roles: [],
  aiContext: {
    currentStepCount: 0,
    identifiedRoles: [],
  },
};

export const useProcessWizardStore = create<WizardStore>((set) => ({
  ...initialState,

  setCurrentStep: (step) => set({ currentStep: step }),

  updateProcessData: (data) =>
    set((state) => ({
      processData: { ...state.processData, ...data },
    })),

  addRole: (role) =>
    set((state) => ({
      roles: [...state.roles, role],
      aiContext: {
        ...state.aiContext,
        identifiedRoles: [...state.aiContext.identifiedRoles, role.name],
      },
    })),

  updateRole: (id, role) =>
    set((state) => ({
      roles: state.roles.map((r) => (r.id === id ? { ...r, ...role } : r)),
    })),

  removeRole: (id) =>
    set((state) => ({
      roles: state.roles.filter((r) => r.id !== id),
      steps: state.steps.map((s) => (s.roleId === id ? { ...s, roleId: undefined } : s)),
    })),

  addStep: (step) =>
    set((state) => ({
      steps: [...state.steps, step],
      aiContext: {
        ...state.aiContext,
        currentStepCount: state.steps.length + 1,
      },
    })),

  updateStep: (id, step) =>
    set((state) => ({
      steps: state.steps.map((s) => (s.id === id ? { ...s, ...step } : s)),
    })),

  removeStep: (id) =>
    set((state) => ({
      steps: state.steps.filter((s) => s.id !== id).map((s, index) => ({
        ...s,
        stepNumber: index + 1,
      })),
    })),

  reorderSteps: (startIndex, endIndex) =>
    set((state) => {
      const result = Array.from(state.steps);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return {
        steps: result.map((s, index) => ({ ...s, stepNumber: index + 1 })),
      };
    }),

  reset: () => set(initialState),
}));
