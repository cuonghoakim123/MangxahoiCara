import { useState, useEffect } from "react";
import { Search, Coffee, Menu, X, LogOut, User, Shield, Bookmark, Video, Image, Music, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useLocalAuth } from "@/lib/local-auth-context";
import { logOut } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UploadArtworkDialog } from "@/components/upload-artwork-dialog";

export function Header() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const { user: firebaseUser } = useAuth();
  const { user: localUser, logout: localLogout } = useLocalAuth();
  const { toast } = useToast();

  // Use local user if available, otherwise firebase user
  const user = localUser || firebaseUser;
  const displayName = localUser?.displayName || localUser?.username || firebaseUser?.displayName || firebaseUser?.email;
  const email = localUser?.email || firebaseUser?.email;

  // Fetch user avatar from profile API
  useEffect(() => {
    if (localUser?.username) {
      fetch(`/api/users/${localUser.username}`, {
        credentials: 'include',
      })
        .then(res => res.json())
        .then(data => {
          if (data.avatarUrl) {
            setAvatarUrl(data.avatarUrl);
          }
        })
        .catch(err => console.error('Error fetching avatar:', err));
    }
  }, [localUser?.username]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const currentType =
    location.startsWith("/video") || location.startsWith("/explore/video")
      ? "video"
      : "image";

  const handleLogout = async () => {
    try {
      if (localUser) {
        await localLogout();
      }
      if (firebaseUser) {
        await logOut();
      }
      toast({
        title: "Logged out successfully",
        description: "See you again!",
      });
      setLocation("/photos");
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to log out",
        variant: "destructive",
      });
    }
  };

  const navItems = [
    { href: "/photos", type: "image", label: "Photos", icon: <Image className="w-4 h-4" /> },
    { href: "/video", type: "video", label: "Video", icon: <Video className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80">
      <div className="relative flex h-14 items-center px-4 gap-2">
        {/* Logo */}
        <Link href="/photos" className="flex items-baseline gap-1.5" data-testid="link-logo">
          <span className="text-2xl text-white tracking-tight font-serif">
            <span className="inline-block border-b-2 border-white pb-[1px] mr-[1px] leading-none">C</span>
            ara
          </span>
          <span className="text-xs text-zinc-500 font-light">Premium</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center ml-6">
          {navItems.map((item) => {
            const isActive = currentType === item.type;

            return (
              <a key={item.href} href={item.href} data-testid={`nav-${item.label.toLowerCase()}`}>
                <button
                  className={`inline-flex items-center justify-center whitespace-nowrap font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover-elevate active-elevate-2 border border-transparent min-h-8 rounded-md px-3 text-sm gap-1.5 transition-colors ${isActive ? "text-white bg-zinc-800/40" : "text-zinc-400 hover:text-white hover:bg-zinc-800/30"}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </a>
            );
          })}
        </nav>

        {/* Search */}
        <form onSubmit={handleSearch} className="ml-2 hidden w-[280px] shrink-0 lg:block xl:w-[320px]">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <Input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 rounded-full border-zinc-800 bg-zinc-900/95 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-zinc-600"
              data-testid="input-search"
            />
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto">
          {user && localUser?.role !== 'admin' && <UploadArtworkDialog />}
          
          <Button
            variant="ghost"
            size="sm"
            className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 gap-1.5 hidden sm:flex transition-colors"
            data-testid="button-coffee"
          >
            <Coffee className="h-4 w-4" />
            <span className="hidden md:inline">Buy Cara a coffee</span>
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="relative h-10 w-10 rounded-full ring-2 ring-zinc-700 hover:ring-zinc-500 transition-all"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage 
                      src={avatarUrl || firebaseUser?.photoURL || undefined} 
                      alt={displayName || "User"}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      {(displayName?.charAt(0) || email?.charAt(0) || "U").toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 bg-zinc-900 border-zinc-800" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex items-center gap-3 py-2">
                    <Avatar className="h-12 w-12">
                      <AvatarImage 
                        src={avatarUrl || firebaseUser?.photoURL || undefined} 
                        alt={displayName || "User"}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-lg">
                        {(displayName?.charAt(0) || email?.charAt(0) || "U").toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-1 flex-1 min-w-0">
                      <p className="text-sm font-semibold leading-none text-white truncate">
                        {displayName || "User"}
                      </p>
                      <p className="text-xs leading-none text-zinc-400 truncate">
                        {email}
                      </p>
                      {localUser?.role === 'admin' && (
                        <span className="text-xs text-blue-400">Admin</span>
                      )}
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-zinc-800" />
                <DropdownMenuItem 
                  className="cursor-pointer text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800 focus:text-white"
                  onClick={() => setLocation(`/profile/${localUser?.username || 'admin'}`)}
                >
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800 focus:text-white"
                  onClick={() => setLocation("/edit-profile")}
                >
                  <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Edit Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800 focus:text-white"
                  onClick={() => setLocation("/saved")}
                >
                  <Bookmark className="mr-2 h-4 w-4" />
                  <span>Saved</span>
                </DropdownMenuItem>
                {localUser?.role === 'admin' && (
                  <DropdownMenuItem 
                    className="cursor-pointer text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800 focus:text-white"
                    onClick={() => setLocation("/admin/dashboard")}
                  >
                    <Shield className="mr-2 h-4 w-4" />
                    <span>Admin Dashboard</span>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator className="bg-zinc-800" />
                <DropdownMenuItem 
                  className="cursor-pointer text-red-400 hover:text-red-300 hover:bg-red-950/50 focus:bg-red-950/50 focus:text-red-300"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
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
            </>
          )}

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
                  className={`w-full justify-start gap-2 ${currentType === item.type ? 'text-white bg-zinc-800' : 'text-zinc-400'}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Button>
              </Link>
            ))}
            
            {user && localUser?.role !== 'admin' && (
              <div className="w-full">
                <UploadArtworkDialog className="w-full justify-start" />
              </div>
            )}
            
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
