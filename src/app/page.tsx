'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, FileText, Workflow, Sparkles, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated Flow Diagram Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="currentColor" className="text-foreground" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Animated connecting lines */}
          <g className="text-foreground" opacity="0.4">
            <line x1="20%" y1="20%" x2="45%" y2="35%" stroke="currentColor" strokeWidth="1.5" className="animate-[drawLine_3s_ease-in-out_infinite]" strokeDasharray="5,5" />
            <line x1="45%" y1="35%" x2="70%" y2="25%" stroke="currentColor" strokeWidth="1.5" className="animate-[drawLine_3.5s_ease-in-out_infinite_0.5s]" strokeDasharray="5,5" />
            <line x1="45%" y1="35%" x2="50%" y2="65%" stroke="currentColor" strokeWidth="1.5" className="animate-[drawLine_4s_ease-in-out_infinite_1s]" strokeDasharray="5,5" />
            <line x1="50%" y1="65%" x2="75%" y2="70%" stroke="currentColor" strokeWidth="1.5" className="animate-[drawLine_3.2s_ease-in-out_infinite_1.5s]" strokeDasharray="5,5" />
          </g>

          {/* Animated nodes */}
          <circle cx="20%" cy="20%" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent animate-pulse" opacity="0.6" />
          <circle cx="45%" cy="35%" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent animate-[pulse_2s_ease-in-out_infinite_0.5s]" opacity="0.6" />
          <circle cx="70%" cy="25%" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent animate-[pulse_2s_ease-in-out_infinite_1s]" opacity="0.6" />
          <circle cx="50%" cy="65%" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent animate-[pulse_2s_ease-in-out_infinite_1.5s]" opacity="0.6" />
          <circle cx="75%" cy="70%" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent animate-[pulse_2s_ease-in-out_infinite_2s]" opacity="0.6" />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
                <Workflow className="w-6 h-6" />
              </div>
              <span className="text-xl font-serif font-semibold text-foreground">ProcessDoc</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 pt-24 pb-32">
        <div className="max-w-4xl mx-auto">
          {/* Announcement Badge */}
          <div className="flex justify-center mb-8 animate-[fadeInDown_0.6s_ease-out]">
            <Badge variant="secondary" className="px-4 py-2 rounded-full font-medium gap-2">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Process Documentation</span>
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="text-center mb-6 animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            <span className="block text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight mb-4">
              Transform Tribal
            </span>
            <span className="block text-5xl md:text-7xl font-serif font-bold leading-tight">
              Knowledge Into{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  Clear SOPs
                </span>
                <span className="absolute bottom-2 left-0 right-0 h-3 bg-accent/20 -rotate-1"></span>
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-center text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-[fadeInUp_0.8s_ease-out_0.4s_both] font-sans">
            Our AI-guided wizard walks your team through documenting processes step-by-step,
            generating professional SOPs and swim lane diagrams automatically.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
            <Button size="lg" className="text-base px-8 py-6 rounded-full group" asChild>
              <Link href="/process/new">
                Start Documenting
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 rounded-full" asChild>
              <Link href="#demo">
                Watch Demo
              </Link>
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col items-center gap-4 animate-[fadeInUp_0.8s_ease-out_0.8s_both]">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted by operations teams at 500+ companies
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 bg-card/50 backdrop-blur-sm border-y border-border/50">
        <div className="container mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From initial capture to polished documentation, we handle the entire workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3 text-foreground">
                AI-Guided Questioning
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our AI asks smart follow-up questions, suggests missing steps, and helps you articulate processes clearly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Workflow className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3 text-foreground">
                Swim Lane Diagrams
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Automatically generate professional swim lane diagrams showing handoffs between roles and departments.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3 text-foreground">
                Multiple Export Formats
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Export to Markdown, Word (DOCX), or visual diagrams. Perfect for wikis, training docs, or presentations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Simple Three-Step Process
            </h2>
            <p className="text-lg text-muted-foreground">
              From blank slate to professional documentation in minutes
            </p>
          </div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex gap-6 items-start group">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg group-hover:scale-110 transition-transform">
                1
              </div>
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-2 text-foreground">
                  Name Your Process
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Start with a simple name and description. Our AI immediately understands the context and prepares relevant questions.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-6 items-start group">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg group-hover:scale-110 transition-transform">
                2
              </div>
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-2 text-foreground">
                  Document Each Step
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Walk through your process step-by-step. Assign roles, add details, and let AI suggest improvements and catch missing steps.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-6 items-start group">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg group-hover:scale-110 transition-transform">
                3
              </div>
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-2 text-foreground">
                  Export & Share
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Generate professional SOPs and diagrams instantly. Export to your preferred format and share with your team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Document Your Processes?
            </h2>
            <p className="text-lg mb-10 text-primary-foreground/90 leading-relaxed">
              Join hundreds of teams who have transformed their tribal knowledge into clear,
              accessible documentation with AI assistance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" className="text-base px-8 py-6 rounded-full group" asChild>
                <Link href="/process/new">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/70">
              No credit card required • Free forever plan available
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
                <Workflow className="w-5 h-5" />
              </div>
              <span className="text-lg font-serif font-semibold text-foreground">ProcessDoc</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 ProcessDoc. Built with AI to help teams work better.
            </p>
          </div>
        </div>
      </footer>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes drawLine {
          0%, 100% {
            stroke-dashoffset: 100;
          }
          50% {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
