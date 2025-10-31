import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Check, Database, Shield, AlertTriangle, Lock } from "lucide-react";

export function ComparisonSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Traditional vs Blockchain Authentication
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how blockchain-based authentication eliminates the vulnerabilities of centralized systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Traditional Authentication */}
          <Card className="border-destructive/20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-destructive/10">
                  <Database className="w-6 h-6 text-destructive" />
                </div>
                <CardTitle className="text-2xl">Traditional Auth</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Single Point of Failure</h3>
                  <p className="text-sm text-muted-foreground">
                    One database breach exposes all user credentials at once.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Centralized Storage</h3>
                  <p className="text-sm text-muted-foreground">
                    All passwords stored in one location vulnerable to hackers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">No Audit Trail</h3>
                  <p className="text-sm text-muted-foreground">
                    Difficult to track unauthorized access or data tampering.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Phishing Vulnerable</h3>
                  <p className="text-sm text-muted-foreground">
                    Users can be tricked into revealing credentials to fake sites.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Trust Required</h3>
                  <p className="text-sm text-muted-foreground">
                    Users must trust the platform to secure their data properly.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Blockchain Authentication */}
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Blockchain Auth</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Decentralized Security</h3>
                  <p className="text-sm text-muted-foreground">
                    Distributed across multiple nodes - no single point of failure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Tamper-Proof Records</h3>
                  <p className="text-sm text-muted-foreground">
                    Cryptographic hashing makes credential alteration impossible.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Complete Transparency</h3>
                  <p className="text-sm text-muted-foreground">
                    Every authentication event is permanently recorded and auditable.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Enhanced Trust</h3>
                  <p className="text-sm text-muted-foreground">
                    Cryptographic verification eliminates need for blind trust.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Immutable History</h3>
                  <p className="text-sm text-muted-foreground">
                    Past records cannot be altered, ensuring data integrity.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
