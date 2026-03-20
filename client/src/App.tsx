import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-provider";
import { AuthProvider } from "@/lib/auth-context";
import { LocalAuthProvider } from "@/lib/local-auth-context";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import ExplorePage from "@/pages/explore";
import PostDetailPage from "@/pages/post-detail";
import SavedPage from "@/pages/saved";
import StorePage from "@/pages/store";
import AboutPage from "@/pages/about";
import ContactPage from "@/pages/contact";
import SearchPage from "@/pages/search";
import ProfilePage from "@/pages/profile";
import EditProfilePage from "@/pages/edit-profile";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminUsers from "@/pages/admin/users";
import AdminArtworks from "@/pages/admin/artworks";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ExplorePage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignupPage} />
      {/* Canonical media routes */}
      <Route path="/photos" component={ExplorePage} />
      <Route path="/video" component={ExplorePage} />
      {/* Backwards-compatible legacy routes */}
      <Route path="/explore" component={ExplorePage} />
      <Route path="/explore/photos" component={ExplorePage} />
      <Route path="/explore/video" component={ExplorePage} />
      <Route path="/post/:id" component={PostDetailPage} />
      <Route path="/:username/photos/:id" component={PostDetailPage} />
      <Route path="/:username/videos/:id" component={PostDetailPage} />
      <Route path="/saved" component={SavedPage} />
      <Route path="/store" component={StorePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/search" component={SearchPage} />
      <Route path="/profile/:username" component={ProfilePage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/edit-profile" component={EditProfilePage} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/artworks" component={AdminArtworks} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <LocalAuthProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </LocalAuthProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
