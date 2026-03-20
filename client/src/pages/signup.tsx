import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Mail, Lock, User } from "lucide-react";
import { SiApple } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";
import { signInWithGoogle } from "@/lib/firebase";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const heroArtwork = "/2.png";

export default function SignupPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleGoogleSignup = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } catch (error: any) {
      setIsLoading(false);
      toast({
        title: "Sign up error",
        description: error.message || "Unable to sign up with Google",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          displayName: formData.username,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      toast({
        title: "Success!",
        description: "Account created successfully",
      });
      
      setLocation("/");
    } catch (error: any) {
      toast({
        title: "Registration failed",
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
          alt="Featured post"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Logo */}
        <div className="absolute top-6 left-6 z-10">
          <Link href="/" className="flex items-baseline gap-1">
            <span className="text-2xl text-white tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Cara</span>
            <span className="text-[10px] text-white/60 font-light">Premium</span>
          </Link>
        </div>
      </div>

      {/* Right Side - Signup Form */}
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
          <h1 className="text-2xl font-semibold text-white mb-1">Sign Up</h1>
          <p className="text-zinc-400 text-sm mb-8">Create your account</p>

          {/* Social Signup Buttons */}
          <div className="space-y-3 mb-6">
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={isLoading}
              className="w-full h-11 flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-white text-sm font-medium transition-colors disabled:opacity-50"
            >
              <FcGoogle className="h-5 w-5" />
              {isLoading ? "Signing up..." : "Sign Up with Google"}
            </button>

            <button
              type="button"
              className="w-full h-11 flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-white text-sm font-medium transition-colors"
            >
              <SiApple className="h-5 w-5" />
              Sign Up with Apple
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

          {/* Signup Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <User className="h-4 w-4" />
              </div>
              <Input
                type="text"
                placeholder="Username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
                className="pl-10 h-11 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <Mail className="h-4 w-4" />
              </div>
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="pl-10 h-11 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <Lock className="h-4 w-4" />
              </div>
              <Input
                type="password"
                placeholder="Password (min 6 characters)"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
                className="pl-10 h-11 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <Lock className="h-4 w-4" />
              </div>
              <Input
                type="password"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
                minLength={6}
                className="pl-10 h-11 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox 
                id="terms" 
                required
                className="border-zinc-600 data-[state=checked]:bg-zinc-600 data-[state=checked]:border-zinc-600 rounded-sm h-4 w-4" 
              />
              <Label htmlFor="terms" className="text-sm text-zinc-400 cursor-pointer font-normal">
                I agree to the Terms of Service and Privacy Policy
              </Label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-white text-black hover:bg-zinc-200 font-medium text-sm rounded disabled:opacity-50"
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          {/* Login Link */}
          <p className="mt-8 text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-500 hover:text-blue-400 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
