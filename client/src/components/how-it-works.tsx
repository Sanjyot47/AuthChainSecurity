import { UserPlus, Hash, Shield, CheckCircle2 } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: UserPlus,
      title: "User Registration",
      description: "User creates an account with username and password. The password is immediately hashed using SHA-256 cryptographic algorithm.",
    },
    {
      number: 2,
      icon: Hash,
      title: "Block Creation",
      description: "A new block is created containing the authentication transaction. The block is cryptographically linked to the previous block via hash chaining.",
    },
    {
      number: 3,
      icon: Shield,
      title: "Distributed Verification",
      description: "The block is verified and added to the distributed ledger. Multiple nodes validate the transaction, ensuring no single entity can alter the data.",
    },
    {
      number: 4,
      icon: CheckCircle2,
      title: "Secure Authentication",
      description: "Future logins verify credentials against the blockchain. The system checks the hash without ever exposing the original password.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Understanding the blockchain authentication process step by step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                {/* Connection line (hidden on mobile, shown on larger screens) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[calc(100%+1.5rem)] h-0.5 bg-border -z-10">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border-r-2 border-t-2 border-border" />
                  </div>
                )}

                <div className="text-center">
                  {/* Number badge */}
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <div className="flex items-center justify-center w-24 h-24 rounded-2xl bg-primary/10 border-2 border-primary/20">
                        <Icon className="w-10 h-10 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                        {step.number}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
