import { useState } from "react";
import { Search, Coffee, MoreVertical, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";

export function Header() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navItems = [
    { href: "/blog", label: "Blog", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
    )},
    { href: "/jobs", label: "Jobs", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )},
    { href: "/explore", label: "Explore", icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
      </svg>
    )},
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80">
      <div className="flex h-14 items-center px-4 gap-2">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 mr-2" data-testid="link-logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="25" fill="none" viewBox="0 0 120 37" className="h-auto w-16">
            <path fill="#fff" d="M25.376 9.984h-5.599a5.477 5.477 0 0 0-.626-1.93 4.912 4.912 0 0 0-1.215-1.457 5.345 5.345 0 0 0-1.713-.92 6.552 6.552 0 0 0-2.084-.32c-1.355 0-2.535.336-3.541 1.01-1.006.664-1.786 1.636-2.34 2.914-.553 1.27-.83 2.813-.83 4.628 0 1.867.277 3.435.83 4.705.563 1.27 1.347 2.228 2.353 2.876 1.005.648 2.169.972 3.49.972.741 0 1.427-.098 2.059-.295a5.24 5.24 0 0 0 1.7-.883 4.7 4.7 0 0 0 1.202-1.444c.303-.57.496-1.215.58-1.931l5.598.025c-.1 1.21-.436 2.387-1.01 3.528a10.09 10.09 0 0 1-2.378 3.11c-1.014.914-2.24 1.64-3.68 2.18-1.44.538-3.07.807-4.893.807-2.443 0-4.616-.537-6.52-1.611-1.892-1.074-3.38-2.63-4.462-4.666C.232 17.287-.309 14.817-.309 11.91c0-2.916.554-5.39 1.662-7.42C2.47 2.46 3.965.906 5.849-.16c1.892-1.073 4.039-1.61 6.43-1.61 1.653 0 3.178.227 4.576.679a11.13 11.13 0 0 1 3.705 2.007 9.91 9.91 0 0 1 2.558 3.25c.64 1.27 1.027 2.71 1.163 4.322l-.905 1.496ZM43.883 22.656l-2.148-6.866h-9.707l-2.148 6.866h-6.072L33.362-1.356h6.7L49.616 22.656h-5.733Zm-10.524-11.2h7.044l-3.51-10.949h-.037l-3.497 10.949ZM51.48 22.656V-1.356h6.034v18.406h10.396v5.606H51.48ZM87.562 22.656l-2.149-6.866H75.706l-2.148 6.866h-6.071L77.041-1.356h6.7l9.554 24.012h-5.733ZM77.039 11.456h7.043l-3.51-10.949h-.036l-3.497 10.949Z"/>
            <path fill="#fff" d="M99.252-1.356h6.034v11.072h.037l8.823-11.072h6.905l-9.258 11.264 9.919 12.748h-7.345l-9.044-12.09h-.037v12.09h-6.034V-1.356Z" opacity=".25"/>
          </svg>
          <span className="text-xs text-zinc-500 font-light">beta</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                size="sm"
                className={`text-sm gap-1.5 transition-colors ${location === item.href ? 'text-white bg-zinc-800/50' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/30'}`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {item.icon}
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xs mx-4 hidden lg:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 bg-zinc-900 border-zinc-700 text-sm placeholder:text-zinc-500 focus-visible:ring-zinc-600 transition-colors"
              data-testid="input-search"
            />
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto">
          <Button
            variant="ghost"
            size="sm"
            className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 gap-1.5 hidden sm:flex transition-colors"
            data-testid="button-coffee"
          >
            <Coffee className="h-4 w-4" />
            <span className="hidden md:inline">Buy Cara a coffee</span>
          </Button>

          <Link href="/login">
            <Button
              variant="outline"
              size="sm"
              className="border-zinc-600 text-white hover:bg-zinc-800 hover:border-zinc-500 px-4 transition-colors"
              data-testid="button-login"
            >
              Log In
            </Button>
          </Link>

          <Link href="/signup">
            <Button
              size="sm"
              className="bg-white text-black hover:bg-zinc-200 px-4 transition-colors"
              data-testid="button-signup"
            >
              Sign Up
            </Button>
          </Link>

          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <Button 
            variant="ghost" 
            size="icon" 
            className="text-zinc-400 hover:text-white hover:bg-zinc-800/50 hidden md:flex transition-colors" 
            data-testid="button-more"
          >
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-black animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col p-4 gap-2">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <Input
                  type="search"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-10 bg-zinc-900 border-zinc-700 text-sm placeholder:text-zinc-500"
                  data-testid="input-search-mobile"
                />
              </div>
            </form>
            
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start gap-2 ${location === item.href ? 'text-white bg-zinc-800' : 'text-zinc-400'}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Button>
              </Link>
            ))}
            
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-amber-500"
            >
              <Coffee className="h-4 w-4" />
              Buy Cara a coffee
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
