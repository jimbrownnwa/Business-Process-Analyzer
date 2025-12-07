'use client';

import { useProcessWizardStore } from '@/store/processWizardStore';
import { BasicInfoStep } from './BasicInfoStep';
import { RolesStep } from './RolesStep';
import { ProcessStepsForm } from './ProcessStepsForm';
import { ReviewStep } from './ReviewStep';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { id: 0, name: 'Basic Info', description: 'Name and describe your process' },
  { id: 1, name: 'Roles', description: 'Define who is involved' },
  { id: 2, name: 'Process Steps', description: 'Document the workflow' },
  { id: 3, name: 'Review', description: 'Preview and export' },
];

export function WizardContainer() {
  const { currentStep, setCurrentStep } = useProcessWizardStore();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-serif font-semibold text-foreground hover:text-accent transition-colors">
              ProcessDoc
            </Link>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Exit</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    {/* Step Circle */}
                    <div
                      className={`
                        w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm
                        transition-all duration-300 mb-3
                        ${
                          index < currentStep
                            ? 'bg-accent text-accent-foreground scale-100'
                            : index === currentStep
                            ? 'bg-primary text-primary-foreground scale-110 shadow-lg'
                            : 'bg-muted text-muted-foreground scale-90'
                        }
                      `}
                    >
                      {index < currentStep ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <span>{index + 1}</span>
                      )}
                    </div>
                    {/* Step Label */}
                    <div className="text-center">
                      <p
                        className={`
                          text-sm font-medium mb-1 transition-colors
                          ${index === currentStep ? 'text-foreground font-semibold' : 'text-muted-foreground'}
                        `}
                      >
                        {step.name}
                      </p>
                      <p className="text-xs text-muted-foreground hidden md:block">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="w-full h-0.5 bg-border relative -mt-16 mx-2">
                      <div
                        className={`
                          h-full bg-accent transition-all duration-500
                          ${index < currentStep ? 'w-full' : 'w-0'}
                        `}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-2xl shadow-xl p-8 md:p-12 min-h-[600px]">
            {/* Step Content */}
            <div className="animate-[fadeIn_0.5s_ease-out]">
              {currentStep === 0 && <BasicInfoStep onNext={handleNext} />}
              {currentStep === 1 && <RolesStep onNext={handleNext} onBack={handleBack} />}
              {currentStep === 2 && <ProcessStepsForm onNext={handleNext} onBack={handleBack} />}
              {currentStep === 3 && <ReviewStep onBack={handleBack} />}
            </div>
          </div>

          {/* Navigation Buttons (for mobile) */}
          <div className="flex items-center justify-between mt-6 md:hidden">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            {currentStep < steps.length - 1 && (
              <Button onClick={handleNext} className="gap-2">
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
