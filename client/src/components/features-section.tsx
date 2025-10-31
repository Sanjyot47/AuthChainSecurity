import { Shield, Lock, Server, Eye, FileCheck, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Tamper-Proof Security",
      description: "Cryptographic hashing ensures credentials cannot be altered or forged once recorded on the blockchain.",
    },
    {
      icon: Server,
      title: "Decentralized Storage",
      description: "No single database to hack. Authentication data is distributed across multiple nodes for maximum resilience.",
    },
    {
      icon: Lock,
      title: "Zero-Knowledge Proof",
      description: "Verify identity without exposing sensitive data. Passwords are never stored or transmitted in plain text.",
    },
    {
      icon: Eye,
      title: "Complete Transparency",
      description: "Every authentication event is recorded and auditable. Track all login attempts and credential changes.",
    },
    {
      icon: FileCheck,
      title: "Immutable Audit Trail",
      description: "Historical records cannot be modified. Perfect for compliance and security investigations.",
    },
    {
      icon: Zap,
      title: "Fast Verification",
      description: "Instant credential verification against distributed ledger. No compromise between security and speed.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Key Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built on blockchain principles to deliver unparalleled security and transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="hover-elevate transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
