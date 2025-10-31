import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { AuthDemoPanel } from "@/components/auth-demo-panel";
import { BlockchainExplorer } from "@/components/blockchain-explorer";
import { ComparisonSection } from "@/components/comparison-section";
import { HowItWorks } from "@/components/how-it-works";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { BlockchainBlock, AuthResponse } from "@shared/schema";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { toast } = useToast();
  const demoRef = useRef<HTMLDivElement>(null);

  // Fetch blockchain blocks
  const { data: blocks = [] } = useQuery<BlockchainBlock[]>({
    queryKey: ["/api/blocks"],
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: async ({ username, passwordHash }: { username: string; passwordHash: string }) => {
      return await apiRequest<AuthResponse>("POST", "/api/auth/register", {
        username,
        passwordHash,
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/blocks"] });
      toast({
        title: "Registration Successful!",
        description: `Account created for ${data.user?.username}. Block hash: ${data.blockHash?.substring(0, 16)}...`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Could not create account. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async ({ username, password }: { username: string; password: string }) => {
      return await apiRequest<AuthResponse>("POST", "/api/auth/login", {
        username,
        password,
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/blocks"] });
      toast({
        title: "Login Successful!",
        description: `Welcome back, ${data.user?.username}! Verified via blockchain.`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRegister = async (username: string, passwordHash: string) => {
    await registerMutation.mutateAsync({ username, passwordHash });
  };

  const handleLogin = async (username: string, password: string) => {
    await loginMutation.mutateAsync({ username, password });
  };

  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">AuthChain</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Button
              variant="ghost"
              onClick={scrollToDemo}
              data-testid="nav-demo"
              className="text-sm"
            >
              Demo
            </Button>
            <Button
              variant="ghost"
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="nav-how-it-works"
              className="text-sm"
            >
              How It Works
            </Button>
          </nav>

          <ThemeToggle />
        </div>
      </header>

      {/* Main content with top padding for fixed header */}
      <main className="pt-16">
        <HeroSection onScrollToDemo={scrollToDemo} />
        
        <div ref={demoRef}>
          <AuthDemoPanel
            onRegister={handleRegister}
            onLogin={handleLogin}
            isLoading={registerMutation.isPending || loginMutation.isPending}
          />
        </div>
        
        <BlockchainExplorer blocks={blocks} />
        <HowItWorks />
        <ComparisonSection />
        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
}
