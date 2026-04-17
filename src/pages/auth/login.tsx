import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { signIn } from "@/services/authService";
import { LogIn, AlertCircle } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { user, profile } = await signIn(email, password);
      
      if (!profile) {
        setError("Profile not found. Please contact support.");
        setLoading(false);
        return;
      }

      // Redirect based on role
      switch (profile.role) {
        case "super_admin":
          router.push("/admin");
          break;
        case "vendor":
          router.push("/vendor/dashboard");
          break;
        case "agent":
          router.push("/agent/dashboard");
          break;
        case "customer":
          router.push("/customer/dashboard");
          break;
        default:
          router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
      setLoading(false);
    }
  };

  return (
    <>
      <SEO 
        title="Sign In - MavensFLY Travel & Tours"
        description="Sign in to access your MavensFLY account"
      />
      <div className="min-h-screen gradient-brand flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <Link href="/">
              <h1 className="text-3xl font-bold gradient-text cursor-pointer">
                MavensFLY
              </h1>
            </Link>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="mt-2"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label htmlFor="password">Password</Label>
                <Link 
                  href="/auth/forgot-password" 
                  className="text-sm text-brand-primary hover:text-brand-secondary"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full gradient-brand text-white py-6"
              disabled={loading}
            >
              <LogIn className="h-5 w-5 mr-2" />
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link 
              href="/auth/register" 
              className="text-brand-primary font-semibold hover:text-brand-secondary"
            >
              Create Account
            </Link>
          </div>
        </Card>
      </div>
    </>
  );
}