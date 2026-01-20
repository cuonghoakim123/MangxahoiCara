import { Link } from "wouter";
import { Header } from "@/components/header";
import { SiX, SiInstagram, SiDiscord } from "react-icons/si";
import { ShoppingCart } from "lucide-react";

const categories = [
  {
    id: "1",
    title: "Editorial Features",
    image: "/attached_assets/image_1768870763586.png",
    bgColor: "bg-zinc-800",
  },
  {
    id: "2",
    title: "Dev Blog",
    image: "",
    bgColor: "bg-amber-100",
    placeholder: true,
  },
  {
    id: "3",
    title: "FAQ",
    image: "",
    bgColor: "bg-sky-200",
    isText: true,
  },
  {
    id: "4",
    title: "Join Our Team",
    image: "",
    bgColor: "bg-red-900",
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
  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black">
        <div className="flex h-14 items-center px-4 gap-6">
          <Link href="/" className="flex items-center gap-1" data-testid="link-blog-logo">
            <span className="text-xl font-serif text-white border-b border-white/50">Cara</span>
            <span className="text-xs text-zinc-500 font-light">blog</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/blog" className="text-sm text-white hover:text-zinc-300">
              Blog
            </Link>
            <Link href="#" className="text-sm text-zinc-400 hover:text-white">
              Shop
            </Link>
            <Link href="#" className="text-sm text-zinc-400 hover:text-white">
              Download
            </Link>
            <Link href="#" className="text-sm text-zinc-400 hover:text-white">
              About
            </Link>
            <Link href="#" className="text-sm text-zinc-400 hover:text-white">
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

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group cursor-pointer"
              data-testid={`category-${cat.id}`}
            >
              <div className={`aspect-square rounded-lg overflow-hidden ${cat.bgColor} relative`}>
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                {cat.isText && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-medium text-zinc-700">Frequently Asked</span>
                    <span className="text-sm font-medium text-zinc-700 absolute top-1/2 mt-3">Questions</span>
                  </div>
                )}
                {cat.placeholder && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-12 bg-amber-200 rounded" />
                  </div>
                )}
              </div>
              <p className="text-center text-sm text-zinc-300 mt-2">{cat.title}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col md:flex-row gap-6 py-6 border-t border-zinc-800 first:border-t-0"
              data-testid={`blog-post-${post.id}`}
            >
              <div className="w-full md:w-48 h-48 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-800">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                  <span>{post.categories.join(", ")}</span>
                  <span className="text-zinc-600">•</span>
                  <span>{post.date}</span>
                </div>
                
                <h2 className="text-xl font-semibold text-white mb-2 hover:text-zinc-300 cursor-pointer">
                  {post.title}
                </h2>
                
                <p className="text-zinc-400 text-sm mb-4">{post.description}</p>
                
                <a
                  href="#"
                  className="text-sm text-white font-medium underline hover:text-zinc-300"
                  data-testid={`read-more-${post.id}`}
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 px-4 py-3 flex items-center justify-between text-xs text-zinc-500">
        <p>By using this website, you agree to our use of cookies. We use cookies to provide you with a great experience and to help our website run effectively.</p>
        <div className="flex gap-2 ml-4">
          <button className="px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded hover:bg-zinc-700" data-testid="button-decline-cookies">
            Decline
          </button>
          <button className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700" data-testid="button-accept-cookies">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
