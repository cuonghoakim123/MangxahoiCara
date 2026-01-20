import { Search, Bell, MessageCircle, Menu, Moon, Sun, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/lib/theme-provider";
import type { FeedTab } from "@shared/schema";

interface HeaderProps {
  activeTab: FeedTab;
  onTabChange: (tab: FeedTab) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 gap-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-menu">
            <Menu className="h-5 w-5" />
          </Button>
          <a href="/" className="flex items-center gap-2" data-testid="link-logo">
            <svg 
              viewBox="0 0 24 24" 
              className="h-7 w-7 text-foreground"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
              <circle cx="12" cy="12" r="5"/>
            </svg>
            <span className="font-semibold text-lg hidden sm:inline-block">Cara</span>
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-1 ml-4">
          <Button
            variant={activeTab === "discover" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onTabChange("discover")}
            data-testid="tab-discover"
            className="text-sm font-medium"
          >
            Discover
          </Button>
          <Button
            variant={activeTab === "following" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onTabChange("following")}
            data-testid="tab-following"
            className="text-sm font-medium"
          >
            Following
          </Button>
          <Button
            variant={activeTab === "latest" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onTabChange("latest")}
            data-testid="tab-latest"
            className="text-sm font-medium"
          >
            Latest
          </Button>
        </nav>

        <div className="flex-1 max-w-md mx-auto hidden lg:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search artists, artworks..."
              className="pl-9 bg-muted/50 border-0 focus-visible:ring-1"
              data-testid="input-search"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-search-mobile">
            <Search className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          <Button variant="ghost" size="icon" data-testid="button-notifications">
            <Bell className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon" data-testid="button-messages">
            <MessageCircle className="h-5 w-5" />
          </Button>

          <Button size="sm" className="hidden sm:flex gap-1 ml-2" data-testid="button-post">
            <Plus className="h-4 w-4" />
            <span>Post</span>
          </Button>

          <Avatar className="h-8 w-8 ml-2 cursor-pointer" data-testid="avatar-user">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex md:hidden items-center justify-center border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onTabChange("discover")}
          className={`flex-1 rounded-none border-b-2 ${activeTab === "discover" ? "border-foreground" : "border-transparent"}`}
          data-testid="tab-discover-mobile"
        >
          Discover
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onTabChange("following")}
          className={`flex-1 rounded-none border-b-2 ${activeTab === "following" ? "border-foreground" : "border-transparent"}`}
          data-testid="tab-following-mobile"
        >
          Following
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onTabChange("latest")}
          className={`flex-1 rounded-none border-b-2 ${activeTab === "latest" ? "border-foreground" : "border-transparent"}`}
          data-testid="tab-latest-mobile"
        >
          Latest
        </Button>
      </div>
    </header>
  );
}
