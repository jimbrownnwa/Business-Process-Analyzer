'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Workflow, FileText, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  // TODO: Fetch processes from database
  const processes: any[] = [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-serif font-semibold text-foreground hover:text-accent transition-colors">
              ProcessDoc
            </Link>
            <Button asChild>
              <Link href="/process/new" className="gap-2">
                <Plus className="w-4 h-4" />
                New Process
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-foreground mb-2">
              Your Processes
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage and export your documented processes
            </p>
          </div>

          {processes.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Workflow className="w-8 h-8 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-serif font-semibold mb-2">
                  No Processes Yet
                </h2>
                <p className="text-muted-foreground mb-6">
                  Get started by documenting your first business process. Our AI-guided wizard makes it easy!
                </p>
                <Button asChild size="lg" className="gap-2">
                  <Link href="/process/new">
                    <Plus className="w-5 h-5" />
                    Create Your First Process
                  </Link>
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {processes.map((process) => (
                <Card key={process.id} className="p-6 hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-2">
                    {process.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {process.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{process.steps?.length || 0} steps</span>
                    <span>Updated {new Date(process.updatedAt).toLocaleDateString()}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
