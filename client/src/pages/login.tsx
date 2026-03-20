import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Mail, Lock } from "lucide-react";
import { SiApple } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";
import { signInWithGoogle, checkRedirectResult } from "@/lib/firebase";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocalAuth } from "@/lib/local-auth-context";

const heroArtwork = "/1.png";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { login } = useLocalAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  // Check for redirect result on mount
  useEffect(() => {
    const handleRedirect = async () => {
      try {
        const user = await checkRedirectResult();
        if (user) {
          toast({
            title: "Login successful!",
            description: `Welcome ${user.displayName || user.email}`,
          });
          setLocation("/explore");
        }
      } catch (error: any) {
        toast({
          title: "Login error",
          description: error.message || "Unable to login with Google",
          variant: "destructive",
        });
      }
    };
    handleRedirect();
  }, [setLocation, toast]);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
      // User will be redirected, no need to handle here
    } catch (error: any) {
      setIsLoading(false);
      toast({
        title: "Login error",
        description: error.message || "Unable to login with Google",
        variant: "destructive",
      });
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(formData.username, formData.password);

      toast({
        title: "Login successful!",
        description: `Welcome back Admin`,
      });
      
      setLocation("/explore");
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left Side - Featured Post */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={heroArtwork}
          alt="Featured post by Tobias Kwan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Logo */}
        <div className="absolute top-6 left-6 z-10">
          <Link href="/" className="flex items-baseline gap-1">
            <span className="text-2xl text-white tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Cara</span>
            <span className="text-[10px] text-white/60 font-light">Premium</span>
          </Link>
        </div>
        {/* Artist Credit */}
        <div className="absolute bottom-6 left-6 z-10">
          <p className="text-xs text-white/70">Art by: Tobias Kwan</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-baseline gap-1">
              <span className="text-2xl text-white" style={{ fontFamily: 'Georgia, serif' }}>Cara</span>
              <span className="text-[10px] text-white/60 font-light">Premium</span>
            </Link>
          </div>

          {/* Header */}
          <h1 className="text-2xl font-semibold text-white mb-1">Log In</h1>
          <p className="text-zinc-400 text-sm mb-8">Welcome back!</p>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full h-11 flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-google-login"
            >
              <FcGoogle className="h-5 w-5" />
              {isLoading ? "Logging in..." : "Log In with Google"}
            </button>

            <button
              type="button"
              className="w-full h-11 flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-white text-sm font-medium transition-colors"
              data-testid="button-apple-login"
            >
              <SiApple className="h-5 w-5" />
              Log In with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-800"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-black text-zinc-500 text-sm">OR</span>
            </div>
          </div>

          {/* Email Form */}
          <form className="space-y-4" onSubmit={handleEmailLogin}>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <Mail className="h-4 w-4" />
              </div>
              <Input
                type="text"
                placeholder="Username or Email"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
                className="pl-10 h-11 bg-zinc-800 border-zinc-700 text-white text-sm placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-0 rounded"
                data-testid="input-email"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <Lock className="h-4 w-4" />
              </div>
              <Input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="pl-10 h-11 bg-zinc-800 border-zinc-700 text-white text-sm placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-0 rounded"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox 
                id="remember" 
                className="border-zinc-600 data-[state=checked]:bg-zinc-600 data-[state=checked]:border-zinc-600 rounded-sm h-4 w-4" 
              />
              <Label htmlFor="remember" className="text-sm text-zinc-400 cursor-pointer font-normal">
                Remember me
              </Label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-white text-black hover:bg-zinc-200 font-medium text-sm rounded disabled:opacity-50"
              data-testid="button-request-login"
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-sm text-zinc-500">
            Don't have an account yet?{" "}
            <Link href="/signup" className="text-blue-500 hover:text-blue-400 transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
