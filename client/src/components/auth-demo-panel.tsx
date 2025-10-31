import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Loader2, Shield } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import CryptoJS from "crypto-js";

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(30),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type RegisterFormData = z.infer<typeof registerSchema>;
type LoginFormData = z.infer<typeof loginSchema>;

interface AuthDemoPanelProps {
  onRegister: (username: string, passwordHash: string) => Promise<void>;
  onLogin: (username: string, password: string) => Promise<void>;
  isLoading: boolean;
}

export function AuthDemoPanel({ onRegister, onLogin, isLoading }: AuthDemoPanelProps) {
  const [activeTab, setActiveTab] = useState<"register" | "login">("register");
  const [hashPreview, setHashPreview] = useState<string>("");
  const [passwordStrength, setPasswordStrength] = useState<number>(0);

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", password: "" },
  });

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const calculatePasswordStrength = (password: string): number => {
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (password.length >= 10) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 15;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 10;
    return Math.min(100, strength);
  };

  const handleRegisterSubmit = async (data: RegisterFormData) => {
    const passwordHash = CryptoJS.SHA256(data.password).toString();
    await onRegister(data.username, passwordHash);
    registerForm.reset();
    setHashPreview("");
    setPasswordStrength(0);
  };

  const handleLoginSubmit = async (data: LoginFormData) => {
    await onLogin(data.username, data.password);
    loginForm.reset();
    setHashPreview("");
  };

  const updateHashPreview = (password: string) => {
    if (password) {
      const hash = CryptoJS.SHA256(password).toString();
      setHashPreview(hash);
      setPasswordStrength(calculatePasswordStrength(password));
    } else {
      setHashPreview("");
      setPasswordStrength(0);
    }
  };

  return (
    <section id="demo" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Interactive Authentication Demo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See blockchain-based authentication in action. Each credential is hashed and recorded on the distributed ledger.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Tab selector */}
          <div className="flex gap-2 mb-6 justify-center">
            <Button
              variant={activeTab === "register" ? "default" : "outline"}
              onClick={() => setActiveTab("register")}
              data-testid="button-tab-register"
              className="px-8"
            >
              Register
            </Button>
            <Button
              variant={activeTab === "login" ? "default" : "outline"}
              onClick={() => setActiveTab("login")}
              data-testid="button-tab-login"
              className="px-8"
            >
              Login
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Registration Panel */}
            {activeTab === "register" && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Create Account</CardTitle>
                  <CardDescription>
                    Register with blockchain-verified credentials. Your password will be hashed before being recorded on the ledger.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...registerForm}>
                    <form onSubmit={registerForm.handleSubmit(handleRegisterSubmit)} className="space-y-6">
                      <FormField
                        control={registerForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Enter your username"
                                data-testid="input-register-username"
                                className="h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={registerForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="password"
                                placeholder="Enter your password"
                                data-testid="input-register-password"
                                className="h-12"
                                onChange={(e) => {
                                  field.onChange(e);
                                  updateHashPreview(e.target.value);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                            
                            {/* Password strength indicator */}
                            {field.value && (
                              <div className="mt-2">
                                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                                  <span>Password Strength</span>
                                  <span>{passwordStrength}%</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className={`h-full transition-all duration-300 ${
                                      passwordStrength < 40
                                        ? "bg-destructive"
                                        : passwordStrength < 70
                                        ? "bg-yellow-500"
                                        : "bg-green-500"
                                    }`}
                                    style={{ width: `${passwordStrength}%` }}
                                  />
                                </div>
                              </div>
                            )}
                          </FormItem>
                        )}
                      />

                      {/* Hash Preview */}
                      {hashPreview && (
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Credential Hash Preview</Label>
                          <div className="bg-muted rounded-lg p-4">
                            <p className="text-xs font-mono break-all text-muted-foreground">
                              {hashPreview}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            This hash will be recorded on the blockchain. Your actual password is never stored.
                          </p>
                        </div>
                      )}

                      <Button
                        type="submit"
                        className="w-full h-12 text-base font-semibold"
                        disabled={isLoading}
                        data-testid="button-register-submit"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating Block...
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            Register on Blockchain
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}

            {/* Login Panel */}
            {activeTab === "login" && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Secure Login</CardTitle>
                  <CardDescription>
                    Authenticate using blockchain verification. Your credentials are validated against the distributed ledger.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit(handleLoginSubmit)} className="space-y-6">
                      <FormField
                        control={loginForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Enter your username"
                                data-testid="input-login-username"
                                className="h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="password"
                                placeholder="Enter your password"
                                data-testid="input-login-password"
                                className="h-12"
                                onChange={(e) => {
                                  field.onChange(e);
                                  updateHashPreview(e.target.value);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Hash Preview for Login */}
                      {hashPreview && (
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Verification Hash</Label>
                          <div className="bg-muted rounded-lg p-4">
                            <p className="text-xs font-mono break-all text-muted-foreground">
                              {hashPreview}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            This hash will be verified against the blockchain records.
                          </p>
                        </div>
                      )}

                      <Button
                        type="submit"
                        className="w-full h-12 text-base font-semibold"
                        disabled={isLoading}
                        data-testid="button-login-submit"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <Shield className="mr-2 h-4 w-4" />
                            Verify on Blockchain
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
