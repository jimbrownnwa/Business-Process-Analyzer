'use client';

import { useState } from 'react';
import { useProcessWizardStore } from '@/store/processWizardStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Plus, X, Users } from 'lucide-react';
import { nanoid } from 'nanoid';

interface RolesStepProps {
  onNext: () => void;
  onBack: () => void;
}

export function RolesStep({ onNext, onBack }: RolesStepProps) {
  const { roles, addRole, updateRole, removeRole } = useProcessWizardStore();
  const [newRole, setNewRole] = useState({ name: '', department: '' });

  const handleAddRole = () => {
    if (newRole.name.trim()) {
      addRole({
        id: nanoid(),
        name: newRole.name.trim(),
        department: newRole.department.trim() || undefined,
      });
      setNewRole({ name: '', department: '' });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddRole();
    }
  };

  const canProceed = roles.length > 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
          Define the Roles Involved
        </h2>
        <p className="text-muted-foreground text-lg">
          Who are the people or departments that participate in this process?
        </p>
      </div>

      {/* Add Role Form */}
      <Card className="p-6 bg-muted/50 border-2 border-dashed">
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="roleName" className="text-base font-medium">
                Role or Person <span className="text-destructive">*</span>
              </Label>
              <Input
                id="roleName"
                value={newRole.name}
                onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                onKeyPress={handleKeyPress}
                placeholder="e.g., Customer Service Rep, Sales Manager"
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department" className="text-base font-medium">
                Department (Optional)
              </Label>
              <Input
                id="department"
                value={newRole.department}
                onChange={(e) => setNewRole({ ...newRole, department: e.target.value })}
                onKeyPress={handleKeyPress}
                placeholder="e.g., Sales, Operations, IT"
                className="h-12"
              />
            </div>
          </div>
          <Button
            onClick={handleAddRole}
            disabled={!newRole.name.trim()}
            className="w-full md:w-auto gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Role
          </Button>
        </div>
      </Card>

      {/* Roles List */}
      {roles.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            Roles ({roles.length})
          </h3>
          <div className="grid gap-3">
            {roles.map((role) => (
              <Card
                key={role.id}
                className="p-4 hover:shadow-md transition-shadow bg-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{role.name}</p>
                    {role.department && (
                      <p className="text-sm text-muted-foreground">
                        {role.department}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRole(role.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No roles added yet. Add at least one role to continue.</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button
          variant="outline"
          onClick={onBack}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!canProceed}
          className="gap-2"
        >
          Continue to Process Steps
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
