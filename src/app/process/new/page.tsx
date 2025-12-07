'use client';

import { useState } from 'react';
import { WizardContainer } from '@/components/process-wizard/WizardContainer';

export default function NewProcessPage() {
  return (
    <div className="min-h-screen bg-background">
      <WizardContainer />
    </div>
  );
}
