import { useState } from "react";
import { Link } from "wouter";
import { SiX, SiInstagram, SiDiscord } from "react-icons/si";
import { ShoppingCart, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categories = [
  {
    id: "1",
    title: "Editorial Features",
    image: "/attached_assets/image_1768870763586.png",
  },
  {
    id: "2",
    title: "Dev Blog",
    image: "/attached_assets/image_1768870795003.png",
  },
  {
    id: "3",
    title: "FAQ",
    bgColor: "bg-sky-300",
    isText: true,
  },
  {
    id: "4",
    title: "Join Our Team",
    image: "/attached_assets/image_1768870763586.png",
    tint: "bg-red-900/50",
  },
];

const blogPosts = [
  {
    id: "1",
    categories: ["Events", "Art Challenges", "Cara Blog"],
    date: "1/17/26",
    title: "[Event] Caraversary 2026!",
    description: "Join us for Cara's anniversary event!",
    image: "/attached_assets/image_1768870763586.png",
  },
  {
    id: "2",
    categories: ["Art Challenges"],
    date: "10/30/25",
    title: "[Event] Huevember 2025!",
    description: "The popular color challenge returns!",
    image: "/attached_assets/image_1768870795003.png",
  },
  {
    id: "3",
    categories: ["Dev Blog", "Updates"],
    date: "9/15/25",
    title: "Platform Updates - September 2025",
    description: "New features and improvements to enhance your experience.",
    image: "/attached_assets/image_1768870763586.png",
  },
  {
    id: "4",
    categories: ["Editorial Features"],
    date: "8/20/25",
    title: "Artist Spotlight: Creative Journeys",
    description: "Featuring inspiring artists from our community.",
    image: "/attached_assets/image_1768870795003.png",
  },
];

export default function BlogPage() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black">
        <div className="flex h-14 items-center px-4 md:px-8">
          <Link href="/" className="flex items-center mr-8" data-testid="link-blog-logo">
            <span className="text-xl font-serif text-white border-b border-white/50">Cara</span>
            <span className="text-[10px] text-zinc-500 ml-1 mt-1">blog</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-white hover:text-zinc-300">
                Blog <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  All Posts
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
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Bugs & Known Issues
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/store" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">
              Shop
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-300">
                Download <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Android
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  iOS
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Cara Logo Download
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-300">
                About <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Cara's Features
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  About Cara
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Join Our Team
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  FAQ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="#" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">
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

      <main className="max-w-5xl mx-auto px-4 py-8 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group cursor-pointer"
              data-testid={`category-${cat.id}`}
            >
              <div className="aspect-square rounded-lg overflow-hidden relative bg-zinc-800">
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                {cat.tint && <div className={`absolute inset-0 ${cat.tint}`} />}
                {cat.bgColor && (
                  <div className={`absolute inset-0 ${cat.bgColor}`} />
                )}
                {cat.isText && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
                    <span className="text-sm font-medium text-zinc-700">Frequently Asked</span>
                    <span className="text-sm font-medium text-zinc-700">Questions</span>
                  </div>
                )}
              </div>
              <p className="text-center text-sm text-zinc-300 mt-3">{cat.title}</p>
            </div>
          ))}
        </div>

        <div className="space-y-0">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`flex flex-col md:flex-row gap-6 py-8 ${index > 0 ? 'border-t border-zinc-800' : ''}`}
              data-testid={`blog-post-${post.id}`}
            >
              <div className="w-full md:w-56 h-56 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-800">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </div>
              
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                  <span>{post.categories.join(", ")}</span>
                  <span className="text-zinc-600">•</span>
                  <span>{post.date}</span>
                </div>
                
                <h2 className="text-2xl font-semibold text-white mb-3 hover:text-zinc-300 cursor-pointer transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-zinc-400 text-sm mb-4">{post.description}</p>
                
                <a
                  href="#"
                  className="text-sm text-white font-medium underline underline-offset-4 hover:text-zinc-300 w-fit"
                  data-testid={`read-more-${post.id}`}
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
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
