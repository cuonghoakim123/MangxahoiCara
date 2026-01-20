import { useState } from "react";
import { Link } from "wouter";
import { SiX, SiInstagram, SiDiscord } from "react-icons/si";
import { ShoppingCart, ChevronDown, Mail, MessageCircle, ExternalLink } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent } from "@/components/ui/card";

const contactSections = [
  {
    id: "help",
    icon: "phone",
    title: "Help/Support",
    content: (
      <>
        <p className="text-zinc-300 mb-4">
          Please check our <a href="#" className="text-white underline hover:text-zinc-300">FAQ</a> to see if your question has been answered. Discord remains the quickest way for us to troubleshoot issues, but we also monitor emails and welcome your feedback!
        </p>
        <p className="text-zinc-300 mb-4">
          Before submitting a bug report, please make sure you are using <strong className="text-white">latest version of the app</strong>!
        </p>
        <div className="space-y-2 ml-4">
          <p className="text-zinc-300 flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <a href="https://discord.gg/VdejWWvc5p" target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-zinc-300">Discord</a>
          </p>
          <p className="text-zinc-300 flex items-center gap-2">
            <Mail className="h-4 w-4" />
            support@cara.app
          </p>
        </div>
        <p className="text-zinc-400 text-sm mt-4">
          Please note that we are a very small group of volunteers and the platform is still in beta, so there may be issues we cannot immediately resolve, and it may take us time to respond to your enquiries. Thank you for understanding.
        </p>
      </>
    ),
  },
  {
    id: "partnerships",
    icon: "handshake",
    title: "Events, Partnerships, Job Listings, etc",
    content: (
      <>
        <p className="text-zinc-300">
          Have questions about partnerships or Cara's <a href="/jobs" className="text-white underline hover:text-zinc-300">jobs board</a>? Email us with details at
        </p>
        <p className="text-zinc-300 flex items-center gap-2 mt-2">
          <Mail className="h-4 w-4" />
          info@cara.app
        </p>
      </>
    ),
  },
  {
    id: "media",
    icon: "laptop",
    title: "Media/PR",
    content: (
      <>
        <p className="text-zinc-300 mb-2">
          For press enquiries, contact us at
        </p>
        <p className="text-zinc-300 flex items-center gap-2">
          <Mail className="h-4 w-4" />
          press@cara.app
        </p>
        <p className="text-zinc-300 mt-4">
          Our brand logo can be downloaded <a href="#" className="text-white underline hover:text-zinc-300 inline-flex items-center gap-1">here <ExternalLink className="h-3 w-3" /></a>.
        </p>
      </>
    ),
  },
  {
    id: "team",
    icon: "users",
    title: "Join Our Team",
    content: (
      <>
        <p className="text-zinc-300 mb-4">
          We are a volunteer-built platform and always on the look out for more engineers, designers, and marketing staff!
        </p>
        <p className="text-zinc-300 mb-4">
          If you are interested in volunteering, you can submit your interest via our <a href="#" className="text-white underline hover:text-zinc-300">Google Form</a>.
        </p>
        <p className="text-zinc-300">
          Interested in learning more? Read our <a href="#" className="text-white underline hover:text-zinc-300">blog post</a>.
        </p>
      </>
    ),
  },
  {
    id: "support",
    icon: "heart",
    title: "Support Cara",
    content: (
      <>
        <p className="text-zinc-300 mb-4">
          Cara is built by a small team of volunteers. If you'd like to support our work, you can:
        </p>
        <ul className="list-disc list-inside text-zinc-300 space-y-2 ml-2">
          <li>Buy merchandise from our <a href="/store" className="text-white underline hover:text-zinc-300">Shop</a></li>
          <li>Support us on <a href="#" className="text-white underline hover:text-zinc-300">Buy Me a Coffee</a></li>
          <li>Spread the word about Cara to other artists!</li>
        </ul>
      </>
    ),
  },
  {
    id: "social",
    icon: "globe",
    title: "Find Us on Social Media",
    content: (
      <div className="flex gap-6">
        <a href="https://twitter.com/cara_hq" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors" data-testid="contact-twitter">
          <SiX className="h-6 w-6" />
        </a>
        <a href="https://instagram.com/cara_artists" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors" data-testid="contact-instagram">
          <SiInstagram className="h-6 w-6" />
        </a>
        <a href="https://discord.gg/VdejWWvc5p" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors" data-testid="contact-discord">
          <SiDiscord className="h-6 w-6" />
        </a>
      </div>
    ),
  },
];

export default function ContactPage() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black">
        <div className="flex h-14 items-center px-4 md:px-8">
          <Link href="/" className="flex items-center mr-8" data-testid="link-contact-logo">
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
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-300">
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

            <Link href="/contact" className="px-3 py-2 text-sm text-white">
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

      <main className="max-w-3xl mx-auto px-4 py-12 pb-24">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
          <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
            <span className="bg-zinc-800 px-3 py-1 rounded-full">Support</span>
            <span>Jan 12</span>
            <span>Written By <span className="text-white">Jingna</span></span>
          </div>
        </div>

        <nav className="mb-8">
          <ul className="space-y-2">
            {contactSections.map((section) => (
              <li key={section.id}>
                <a 
                  href={`#${section.id}`} 
                  className="text-zinc-300 hover:text-white transition-colors"
                  data-testid={`link-nav-${section.id}`}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6">
          {contactSections.map((section) => (
            <Card 
              key={section.id} 
              id={section.id}
              className="bg-zinc-900/50 border-zinc-800"
              data-testid={`section-${section.id}`}
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  {section.title}
                </h3>
                {section.content}
              </CardContent>
            </Card>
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
