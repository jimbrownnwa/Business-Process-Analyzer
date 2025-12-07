'use client';

import { useState } from 'react';
import { useProcessWizardStore } from '@/store/processWizardStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Download, FileText, Save, CheckCircle2, Workflow } from 'lucide-react';
import Link from 'next/link';

interface ReviewStepProps {
  onBack: () => void;
}

export function ReviewStep({ onBack }: ReviewStepProps) {
  const { processData, steps, roles } = useProcessWizardStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Implement save to database
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
    }, 1000);
  };

  const handleExportMarkdown = () => {
    // TODO: Implement markdown export
    console.log('Export to Markdown');
  };

  const getRoleName = (roleId?: string) => {
    if (!roleId) return 'Unassigned';
    const role = roles.find((r) => r.id === roleId);
    return role?.name || 'Unknown Role';
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
            Review Your Process
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything looks good? Save and export your documentation.
          </p>
        </div>
        {isSaved && (
          <Badge className="gap-2 px-4 py-2 bg-green-500/10 text-green-700 border-green-500/20">
            <CheckCircle2 className="w-4 h-4" />
            Saved
          </Badge>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="flowchart">Flow Chart</TabsTrigger>
          <TabsTrigger value="markdown">Markdown Preview</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6 space-y-6">
          {/* Process Info */}
          <Card className="p-6">
            <h3 className="text-xl font-serif font-semibold mb-4">Process Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Name</p>
                <p className="text-lg font-medium">{processData.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p className="text-foreground">{processData.description}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                {processData.processType && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Type</p>
                    <Badge variant="secondary">{processData.processType}</Badge>
                  </div>
                )}
                {processData.industry && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Industry</p>
                    <Badge variant="secondary">{processData.industry}</Badge>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Roles */}
          <Card className="p-6">
            <h3 className="text-xl font-serif font-semibold mb-4">Roles ({roles.length})</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {roles.map((role) => (
                <div key={role.id} className="p-3 bg-muted/50 rounded-lg">
                  <p className="font-medium">{role.name}</p>
                  {role.department && (
                    <p className="text-sm text-muted-foreground">{role.department}</p>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Process Steps */}
          <Card className="p-6">
            <h3 className="text-xl font-serif font-semibold mb-4">Process Steps ({steps.length})</h3>
            <div className="space-y-4">
              {steps.map((step, index) => {
                const previousRole = index > 0 ? steps[index - 1].roleId : null;
                const isHandoff = step.roleId && previousRole && step.roleId !== previousRole;

                return (
                  <div key={step.id}>
                    {isHandoff && (
                      <div className="flex items-center gap-2 my-3 ml-8">
                        <div className="flex-1 h-px bg-accent/30"></div>
                        <Badge variant="outline" className="gap-1 text-xs">
                          Handoff: {getRoleName(previousRole)} → {getRoleName(step.roleId)}
                        </Badge>
                        <div className="flex-1 h-px bg-accent/30"></div>
                      </div>
                    )}
                    <div className="flex gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                        {step.stepNumber}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground mb-1">{step.name}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <Badge variant="outline">{getRoleName(step.roleId)}</Badge>
                          {step.duration && <Badge variant="secondary">⏱️ {step.duration}</Badge>}
                          {step.resources && <Badge variant="secondary">🔧 {step.resources}</Badge>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </TabsContent>

        {/* Flow Chart Tab */}
        <TabsContent value="flowchart" className="mt-6">
          <Card className="p-12 min-h-96 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Workflow className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Flow Chart Coming Soon</p>
              <p className="text-sm">Swim lane diagram visualization will be available in the next phase.</p>
            </div>
          </Card>
        </TabsContent>

        {/* Markdown Preview Tab */}
        <TabsContent value="markdown" className="mt-6">
          <Card className="p-6">
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <pre className="bg-muted p-6 rounded-lg overflow-x-auto text-sm">
                <code>{`# ${processData.name}

## Overview
${processData.description}

${processData.processType ? `**Process Type:** ${processData.processType}` : ''}
${processData.industry ? `**Industry:** ${processData.industry}` : ''}

---

## Roles & Responsibilities

${roles.map(role => `### ${role.name}${role.department ? `\n**Department:** ${role.department}` : ''}`).join('\n\n')}

---

## Process Steps

${steps.map(step => `### Step ${step.stepNumber}: ${step.name}

**Responsible:** ${getRoleName(step.roleId)}
${step.duration ? `**Duration:** ${step.duration}` : ''}
${step.resources ? `**Resources:** ${step.resources}` : ''}

${step.description}
`).join('\n---\n\n')}

---

*Generated by ProcessDoc*
`}</code>
              </pre>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t">
        <Button variant="outline" onClick={onBack} className="gap-2 w-full sm:w-auto">
          <ArrowLeft className="w-4 h-4" />
          Back to Edit Steps
        </Button>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            onClick={handleExportMarkdown}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export Markdown
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving || isSaved}
            className="gap-2"
          >
            {isSaving ? (
              <>Saving...</>
            ) : isSaved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Process
              </>
            )}
          </Button>
        </div>
      </div>

      {isSaved && (
        <Card className="p-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-green-900 dark:text-green-100 mb-1">
                Process Saved Successfully!
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300 mb-3">
                Your process documentation has been saved. You can now export it or view it in your dashboard.
              </p>
              <Button variant="outline" size="sm" asChild className="border-green-600 text-green-700 hover:bg-green-50">
                <Link href="/dashboard">
                  View Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
