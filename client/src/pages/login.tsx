import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";
import { SiGoogle, SiApple } from "react-icons/si";
const heroArtwork = "/attached_assets/image_1768870795003.png";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-black flex">
      {/* Left Side - Artwork */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={heroArtwork}
          alt="Artwork by Tobias Kwan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Logo */}
        <div className="absolute top-6 left-6 z-10">
          <Link href="/" className="flex items-baseline gap-0.5">
            <span className="text-2xl font-serif text-white tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Cara</span>
            <span className="text-[10px] text-white/60 font-light ml-1">beta</span>
          </Link>
        </div>
        {/* Artist Credit */}
        <div className="absolute bottom-6 left-6 z-10">
          <p className="text-xs text-white/70">Art by: Tobias Kwan</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-baseline gap-0.5">
              <span className="text-2xl font-serif text-white" style={{ fontFamily: 'Georgia, serif' }}>Cara</span>
              <span className="text-[10px] text-white/60 font-light ml-1">beta</span>
            </Link>
          </div>

          {/* Header */}
          <h1 className="text-2xl font-semibold text-white mb-1">Log In</h1>
          <p className="text-zinc-400 text-sm mb-8">Welcome back!</p>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button
              type="button"
              className="w-full h-11 flex items-center justify-center gap-3 bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700 rounded-md text-white text-sm font-medium transition-colors"
              data-testid="button-google-login"
            >
              <SiGoogle className="h-4 w-4" />
              Log In with Google
            </button>

            <button
              type="button"
              className="w-full h-11 flex items-center justify-center gap-3 bg-white hover:bg-zinc-100 border border-zinc-300 rounded-md text-black text-sm font-medium transition-colors"
              data-testid="button-apple-login"
            >
              <SiApple className="h-5 w-5" />
              Log In with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-700/50"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-black text-zinc-500 text-xs uppercase tracking-wider">or</span>
            </div>
          </div>

          {/* Email Form */}
          <form className="space-y-4">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <Mail className="h-4 w-4" />
              </div>
              <Input
                type="text"
                placeholder="Your Email or Username"
                className="pl-10 h-11 bg-zinc-900/50 border-zinc-700/50 text-white text-sm placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-0 rounded-md"
                data-testid="input-email"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox 
                id="remember" 
                className="border-zinc-600 data-[state=checked]:bg-white data-[state=checked]:text-black rounded-sm h-4 w-4" 
              />
              <Label htmlFor="remember" className="text-sm text-zinc-400 cursor-pointer font-normal">
                Remember me
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-white text-black hover:bg-zinc-100 font-medium text-sm rounded-md"
              data-testid="button-request-login"
            >
              Request Log In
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
