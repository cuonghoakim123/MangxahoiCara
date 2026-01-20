import { useState } from "react";
import { Link } from "wouter";
import { SiX, SiInstagram, SiDiscord } from "react-icons/si";
import { ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const heroArtwork = "/attached_assets/image_1768870795003.png";

export default function AboutPage() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black">
        <div className="flex h-14 items-center px-4 md:px-8">
          <Link href="/" className="flex items-center mr-8" data-testid="link-about-logo">
            <span className="text-xl font-serif text-white border-b border-white/50">Cara</span>
            <span className="text-[10px] text-zinc-500 ml-1 mt-1">blog</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-300">
                Blog <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  <Link href="/blog">All Posts</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Art Challenges
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Dev Blog
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Editorial Features
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/store" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">
              Shop
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-white">
                About <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Cara's Features
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  <Link href="/about">About Cara</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Join Our Team
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  FAQ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/contact" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4 ml-auto">
            <a href="#" className="text-zinc-400 hover:text-white" data-testid="link-twitter">
              <SiX className="h-4 w-4" />
            </a>
            <a href="#" className="text-zinc-400 hover:text-white" data-testid="link-instagram">
              <SiInstagram className="h-4 w-4" />
            </a>
            <a href="#" className="text-zinc-400 hover:text-white" data-testid="link-discord">
              <SiDiscord className="h-4 w-4" />
            </a>
            <a href="#" className="text-zinc-400 hover:text-white" data-testid="link-cart">
              <ShoppingCart className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="pb-24">
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-56px)]">
          <div className="lg:w-1/2 relative">
            <img
              src={heroArtwork}
              alt="Art by Tobias Kwan"
              className="w-full h-64 lg:h-full object-cover"
            />
            <div className="absolute bottom-4 right-4 lg:bottom-8 lg:right-8">
              <p className="text-xs text-white/70">
                Art by{" "}
                <a href="#" className="underline hover:text-white">
                  Tobias Kwan
                </a>
              </p>
            </div>
          </div>

          <div className="lg:w-1/2 flex flex-col justify-center px-6 py-12 lg:px-12 lg:py-16">
            <div className="max-w-lg">
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">About Cara</h1>
              <div className="w-16 h-0.5 bg-white/30 mb-8"></div>

              <div className="space-y-6 text-zinc-300 text-sm leading-relaxed">
                <p>
                  Cara is a social media and portfolio platform for artists. We're building a place where 
                  you can be free from AI-generated content and truly focus on connecting with other creators.
                </p>

                <p>
                  The platform was created by{" "}
                  <a href="#" className="text-white underline hover:text-zinc-300">
                    Jingna Zhang
                  </a>
                  , an award-winning art director and photographer, along with a small team of volunteers 
                  who are passionate about supporting the artistic community.
                </p>

                <p>
                  Cara was born out of necessity. As AI-generated images began flooding existing social 
                  media platforms, artists found themselves struggling to be seen among the noise. We 
                  wanted to create a space that prioritizes human creativity.
                </p>

                <p>
                  Our mission is simple: to give artists a home where their work is valued and protected, 
                  where they can build genuine connections with other creators, and where human artistry 
                  takes center stage.
                </p>

                <p>
                  We're still in beta, which means we're constantly improving. Your feedback helps us 
                  build a better platform for everyone. Thank you for being part of our journey.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/signup">
                  <Button className="bg-white text-black hover:bg-zinc-200" data-testid="button-join-cara">
                    Join Cara
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="outline" className="border-zinc-600 text-white hover:bg-zinc-800" data-testid="button-explore">
                    Explore Art
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 border-t border-zinc-800 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400 z-50">
          <p className="text-center sm:text-left">
            By using this website, you agree to our use of cookies. We use cookies to provide you with a great experience and to help our website run effectively.
          </p>
          <div className="flex gap-2 flex-shrink-0">
            <button 
              onClick={() => setShowCookieBanner(false)}
              className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded hover:bg-zinc-700 transition-colors" 
              data-testid="button-decline-cookies"
            >
              Decline
            </button>
            <button 
              onClick={() => setShowCookieBanner(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" 
              data-testid="button-accept-cookies"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
