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
import { Badge } from "@/components/ui/badge";

const products = [
  {
    id: "1",
    title: "Katsuya Terada Tote Bag",
    artist: "Katsuya Terada",
    price: "$30.00",
    image: "/attached_assets/image_1768870763586.png",
    soldOut: true,
  },
  {
    id: "2",
    title: "Wayne Barlowe Tote Bag",
    artist: "Wayne Barlowe",
    price: "$30.00",
    image: "/attached_assets/image_1768870795003.png",
    soldOut: true,
  },
  {
    id: "3",
    title: "Jeff Simpson Tote Bag",
    artist: "Jeff Simpson",
    price: "$30.00",
    image: "/attached_assets/image_1768870763586.png",
    soldOut: true,
  },
  {
    id: "4",
    title: "Tobias Kwan Tote Bag",
    artist: "Tobias Kwan",
    price: "$30.00",
    image: "/attached_assets/image_1768870795003.png",
    soldOut: true,
  },
  {
    id: "5",
    title: "Jingna Zhang Tote Bag",
    artist: "Jingna Zhang",
    price: "$30.00",
    image: "/attached_assets/image_1768870763586.png",
    soldOut: true,
  },
  {
    id: "6",
    title: "Beatrice Blue Tote Bag",
    artist: "Beatrice Blue",
    price: "$30.00",
    image: "/attached_assets/image_1768870795003.png",
    soldOut: false,
  },
  {
    id: "7",
    title: "Entei Ryu Tote Bag",
    artist: "Entei Ryu",
    price: "$30.00",
    image: "/attached_assets/image_1768870763586.png",
    soldOut: false,
  },
  {
    id: "8",
    title: "Jing Liang Tote Bag",
    artist: "Jing Liang",
    price: "$30.00",
    image: "/attached_assets/image_1768870795003.png",
    soldOut: false,
  },
  {
    id: "9",
    title: "Weilin Zhang Tote Bag",
    artist: "Weilin Zhang",
    price: "$30.00",
    image: "/attached_assets/image_1768870763586.png",
    soldOut: false,
  },
];

export default function StorePage() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black">
        <div className="flex h-14 items-center px-4 md:px-8">
          <Link href="/" className="flex items-center mr-8" data-testid="link-store-logo">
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

            <Link href="/store" className="px-3 py-2 text-sm text-white">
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
            <a href="#" className="text-zinc-400 hover:text-white relative" data-testid="link-cart">
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 bg-zinc-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 pb-24">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-white mb-2">Cara Shop</h1>
          <p className="text-zinc-400 text-sm">
            Cara tote bags featuring art from Katsuya Terada, Wayne Barlowe, Jeff Simpson, Tobias Kwan, Jingna Zhang, Beatrice Blue, Entei Ryu, Jing Liang, and Weilin Zhang.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              data-testid={`product-${product.id}`}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-zinc-800 relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.soldOut && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-zinc-900/90 text-white text-xs">
                      Sold Out
                    </Badge>
                  </div>
                )}
              </div>
              <div className="mt-3">
                <h3 className="text-white font-medium text-sm group-hover:text-zinc-300 transition-colors">
                  {product.title}
                </h3>
                <p className="text-zinc-500 text-sm mt-1">{product.price}</p>
              </div>
            </div>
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
