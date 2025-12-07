'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useProcessWizardStore } from '@/store/processWizardStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight } from 'lucide-react';

const schema = z.object({
  name: z.string().min(3, 'Process name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  processType: z.string().optional(),
  industry: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface BasicInfoStepProps {
  onNext: () => void;
}

export function BasicInfoStep({ onNext }: BasicInfoStepProps) {
  const { processData, updateProcessData } = useProcessWizardStore();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: processData,
    mode: 'onChange',
  });

  const onSubmit = (data: FormData) => {
    updateProcessData(data);
    onNext();
  };

  const processType = watch('processType');

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
          Let's Start With the Basics
        </h2>
        <p className="text-muted-foreground text-lg">
          Give your process a name and tell us what it's all about.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Process Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-base font-medium">
            Process Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="e.g., Customer Onboarding, Invoice Processing, Bug Triage"
            className="text-lg h-12"
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="text-base font-medium">
            Description <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="description"
            {...register('description')}
            placeholder="Describe the purpose and goal of this process. What problem does it solve? When is it used?"
            className="min-h-32 text-base resize-none"
          />
          {errors.description && (
            <p className="text-sm text-destructive">{errors.description.message}</p>
          )}
          <p className="text-sm text-muted-foreground">
            A clear description helps our AI provide better suggestions later.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Process Type */}
          <div className="space-y-2">
            <Label htmlFor="processType" className="text-base font-medium">
              Process Type
            </Label>
            <Select
              value={processType}
              onValueChange={(value) => setValue('processType', value, { shouldValidate: true })}
            >
              <SelectTrigger id="processType" className="h-12">
                <SelectValue placeholder="Select a type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="service">Service Delivery</SelectItem>
                <SelectItem value="administrative">Administrative</SelectItem>
                <SelectItem value="sales">Sales & Marketing</SelectItem>
                <SelectItem value="hr">HR & Recruitment</SelectItem>
                <SelectItem value="it">IT & Support</SelectItem>
                <SelectItem value="finance">Finance & Accounting</SelectItem>
                <SelectItem value="qa">Quality Assurance</SelectItem>
                <SelectItem value="supply-chain">Supply Chain</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Industry */}
          <div className="space-y-2">
            <Label htmlFor="industry" className="text-base font-medium">
              Industry
            </Label>
            <Input
              id="industry"
              {...register('industry')}
              placeholder="e.g., Healthcare, SaaS, Manufacturing"
              className="h-12"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-6">
          <Button
            type="submit"
            size="lg"
            disabled={!isValid}
            className="gap-2 px-8"
          >
            Continue to Roles
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
