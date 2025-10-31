import { Shield, Lock, Server } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection({ onScrollToDemo }: { onScrollToDemo: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      
      {/* Floating shapes for visual interest */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Logo/Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl" />
            <div className="relative bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-2xl p-6">
              <Shield className="w-16 h-16 text-primary" />
            </div>
          </div>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          AuthChain
        </h1>
        
        <p className="text-2xl md:text-3xl font-semibold mb-4 text-foreground/90">
          Blockchain-Based Authentication
        </p>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
          Eliminate single points of failure with decentralized, tamper-proof authentication. 
          Experience the future of fintech security through distributed credential verification.
        </p>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-12 text-sm md:text-base font-medium text-muted-foreground">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" />
            <span>Secure</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border" />
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-primary" />
            <span>Decentralized</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border" />
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span>Tamper-Proof</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            onClick={onScrollToDemo}
            data-testid="button-launch-demo"
            className="text-base px-8 h-12 rounded-lg font-semibold"
          >
            Launch Demo
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="button-learn-more"
            className="text-base px-8 h-12 rounded-lg font-semibold backdrop-blur-sm"
          >
            Learn How It Works
          </Button>
        </div>
      </div>
    </section>
  );
}
