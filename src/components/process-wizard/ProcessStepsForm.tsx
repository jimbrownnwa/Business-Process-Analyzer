'use client';

import { useState } from 'react';
import { useProcessWizardStore } from '@/store/processWizardStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Plus, X, GripVertical, Sparkles, AlertCircle } from 'lucide-react';
import { nanoid } from 'nanoid';

interface ProcessStepsFormProps {
  onNext: () => void;
  onBack: () => void;
}

export function ProcessStepsForm({ onNext, onBack }: ProcessStepsFormProps) {
  const { steps, roles, addStep, updateStep, removeStep } = useProcessWizardStore();
  const [newStep, setNewStep] = useState({
    name: '',
    description: '',
    roleId: '',
    duration: '',
    resources: '',
  });
  const [showAISuggestions, setShowAISuggestions] = useState(false);

  const handleAddStep = () => {
    if (newStep.name.trim() && newStep.description.trim()) {
      addStep({
        id: nanoid(),
        stepNumber: steps.length + 1,
        name: newStep.name.trim(),
        description: newStep.description.trim(),
        roleId: newStep.roleId || undefined,
        duration: newStep.duration.trim() || undefined,
        resources: newStep.resources.trim() || undefined,
        dependsOn: [],
      });
      setNewStep({
        name: '',
        description: '',
        roleId: '',
        duration: '',
        resources: '',
      });
    }
  };

  const getRoleName = (roleId?: string) => {
    if (!roleId) return 'Unassigned';
    const role = roles.find((r) => r.id === roleId);
    return role?.name || 'Unknown Role';
  };

  const canProceed = steps.length > 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
          Document Your Process Steps
        </h2>
        <p className="text-muted-foreground text-lg">
          Break down your process into clear, sequential steps.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Form - Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Add Step Form */}
          <Card className="p-6 bg-muted/30 border-2">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-accent" />
              Add New Step
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="stepName" className="text-base font-medium">
                  Step Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="stepName"
                  value={newStep.name}
                  onChange={(e) => setNewStep({ ...newStep, name: e.target.value })}
                  placeholder="e.g., Receive customer order"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="stepDescription" className="text-base font-medium">
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="stepDescription"
                  value={newStep.description}
                  onChange={(e) => setNewStep({ ...newStep, description: e.target.value })}
                  placeholder="Describe what happens in this step, including any key details or requirements..."
                  className="min-h-24 resize-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stepRole" className="text-base font-medium">
                    Assigned Role
                  </Label>
                  <Select
                    value={newStep.roleId}
                    onValueChange={(value) => setNewStep({ ...newStep, roleId: value })}
                  >
                    <SelectTrigger id="stepRole">
                      <SelectValue placeholder="Select role..." />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                          {role.department && (
                            <span className="text-muted-foreground"> ({role.department})</span>
                          )}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stepDuration" className="text-base font-medium">
                    Duration (Optional)
                  </Label>
                  <Input
                    id="stepDuration"
                    value={newStep.duration}
                    onChange={(e) => setNewStep({ ...newStep, duration: e.target.value })}
                    placeholder="e.g., 5 minutes, 1 hour"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stepResources" className="text-base font-medium">
                  Resources/Tools (Optional)
                </Label>
                <Input
                  id="stepResources"
                  value={newStep.resources}
                  onChange={(e) => setNewStep({ ...newStep, resources: e.target.value })}
                  placeholder="e.g., CRM system, order form, approval workflow"
                />
              </div>

              <Button
                onClick={handleAddStep}
                disabled={!newStep.name.trim() || !newStep.description.trim()}
                className="w-full gap-2"
                size="lg"
              >
                <Plus className="w-4 h-4" />
                Add Step {steps.length + 1}
              </Button>
            </div>
          </Card>

          {/* Steps List */}
          {steps.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">
                Process Steps ({steps.length})
              </h3>
              <div className="space-y-3">
                {steps.map((step, index) => {
                  const previousRole = index > 0 ? steps[index - 1].roleId : null;
                  const isHandoff = step.roleId && previousRole && step.roleId !== previousRole;

                  return (
                    <div key={step.id}>
                      {isHandoff && (
                        <div className="flex items-center gap-2 mb-2 ml-4">
                          <div className="flex-1 h-px bg-accent/30"></div>
                          <Badge variant="secondary" className="gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Handoff: {getRoleName(previousRole)} → {getRoleName(step.roleId)}
                          </Badge>
                          <div className="flex-1 h-px bg-accent/30"></div>
                        </div>
                      )}
                      <Card className="p-4 hover:shadow-md transition-all">
                        <div className="flex gap-3">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                              {step.stepNumber}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h4 className="font-semibold text-foreground">{step.name}</h4>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeStep(step.id)}
                                className="text-muted-foreground hover:text-destructive shrink-0"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                            <div className="flex flex-wrap gap-2">
                              <Badge variant="outline">{getRoleName(step.roleId)}</Badge>
                              {step.duration && (
                                <Badge variant="secondary">⏱️ {step.duration}</Badge>
                              )}
                              {step.resources && (
                                <Badge variant="secondary">🔧 {step.resources}</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* AI Suggestions Sidebar - Right Side */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20 sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent" />
              <h3 className="font-semibold text-lg">AI Suggestions</h3>
            </div>

            {steps.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                <Sparkles className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p>Add your first step to get AI-powered suggestions!</p>
              </div>
            ) : steps.length < 3 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                <p className="mb-4">Add at least 3 steps to unlock AI suggestions for:</p>
                <ul className="text-left space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Missing step detection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Process improvements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Handoff optimization</span>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  AI suggestions will appear here as you build your process. This feature will be available in the next phase.
                </p>
                <Button variant="outline" size="sm" className="w-full gap-2" disabled>
                  <Sparkles className="w-4 h-4" />
                  Check for Missing Steps
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Roles
        </Button>
        <Button onClick={onNext} disabled={!canProceed} className="gap-2">
          Continue to Review
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
