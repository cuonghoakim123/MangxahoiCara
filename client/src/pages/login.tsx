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
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src={heroArtwork}
          alt="Artwork by Tobias Kwan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-6 left-6 z-10">
          <Link href="/" className="flex items-center gap-1">
            <span className="text-2xl font-serif text-white/90 border-b border-white/50">Cara</span>
            <span className="text-xs text-white/50 font-light">beta</span>
          </Link>
        </div>
        <div className="absolute bottom-6 left-6 z-10">
          <p className="text-xs text-white/70">Art by: Tobias Kwan</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-1">
              <span className="text-2xl font-serif text-white border-b border-white/50">Cara</span>
              <span className="text-xs text-zinc-500 font-light">beta</span>
            </Link>
          </div>

          <h1 className="text-2xl font-semibold text-white mb-2">Log In</h1>
          <p className="text-zinc-400 mb-8">Welcome back!</p>

          <div className="space-y-3 mb-6">
            <Button
              variant="outline"
              className="w-full h-12 bg-zinc-900 border-zinc-700 text-white hover:bg-zinc-800 justify-center gap-3"
              data-testid="button-google-login"
            >
              <SiGoogle className="h-5 w-5 text-white" />
              Log In with Google
            </Button>

            <Button
              variant="outline"
              className="w-full h-12 bg-zinc-100 border-zinc-300 text-black hover:bg-zinc-200 justify-center gap-3"
              data-testid="button-apple-login"
            >
              <SiApple className="h-5 w-5 text-black" />
              Log In with Apple
            </Button>
          </div>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-black text-zinc-500">OR</span>
            </div>
          </div>

          <form className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
              <Input
                type="text"
                placeholder="Your Email or Username"
                className="pl-11 h-12 bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500"
                data-testid="input-email"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" className="border-zinc-600 data-[state=checked]:bg-zinc-600" />
              <Label htmlFor="remember" className="text-sm text-zinc-400 cursor-pointer">
                Remember me
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-white text-black hover:bg-zinc-200 font-medium"
              data-testid="button-request-login"
            >
              Request Log In
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-zinc-500">
            Don't have an account yet?{" "}
            <Link href="/signup" className="text-blue-500 hover:text-blue-400">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
