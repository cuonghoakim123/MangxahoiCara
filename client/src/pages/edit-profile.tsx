import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/header";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalAuth } from "@/lib/local-auth-context";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Camera } from "lucide-react";
import { fetchWithAuth, fetchJSONWithAuth, getAuthHeaders } from "@/lib/api-utils";

export default function EditProfilePage() {
  const [, setLocation] = useLocation();
  const { user } = useLocalAuth();
  const { toast } = useToast();
  
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocationValue] = useState("");
  const [website, setWebsite] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [coffeeBadge, setCoffeeBadge] = useState("visible");
  const [profileView, setProfileView] = useState("portfolio");
  const [accountType, setAccountType] = useState("individual");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!user) {
      setLocation("/login");
      return;
    }
    
    // Load current profile data
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/users/${user?.username}`, {
        credentials: "include",
      });
      
      if (response.ok) {
        const data = await response.json();
        setDisplayName(data.displayName || "");
        setUsername(data.username || user?.username || "");
        setBio(data.bio || "");
        setLocationValue(data.location || "");
        setWebsite(data.website || "");
        setAvatarUrl(data.avatarUrl || "");
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetchWithAuth('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        toast({ title: "Error", description: data.error || "Failed to upload avatar", variant: "destructive" });
        return;
      }

      const data = await response.json();
      setAvatarUrl(data.url);
      toast({ description: "Avatar uploaded successfully" });
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({ title: "Error", description: error.message || "Failed to upload avatar", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate username format
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    if (!usernameRegex.test(username)) {
      toast({ 
        title: "Invalid username", 
        description: "Username must be 3-20 characters and contain only letters, numbers, and underscores",
        variant: "destructive" 
      });
      setLoading(false);
      return;
    }

    const payload = {
      displayName,
      username,
      bio,
      location,
      website,
      avatarUrl,
    };

    try {
      const data = await fetchJSONWithAuth(`/api/users/${user?.username}/update`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });

      toast({ title: "Success", description: "Profile updated successfully" });
      // Redirect to new username profile if username changed
      setLocation(`/profile/${username}`);
      // Reload to update session
      window.location.href = `/profile/${username}`;
    } catch (error: any) {
      console.error('Update error:', error);
      
      // If authentication error, suggest re-login
      if (error.message.includes('authenticated') || error.message.includes('401')) {
        toast({ 
          title: "Session Expired", 
          description: "Please login again to continue", 
          variant: "destructive" 
        });
        setTimeout(() => {
          localStorage.removeItem('cara_token');
          localStorage.removeItem('cara_user');
          setLocation('/login');
        }, 2000);
      } else {
        toast({ title: "Error", description: error.message || "Failed to update profile", variant: "destructive" });
      }
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation(`/profile/${user.username}`)}
            className="text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold text-white">Setup your profile</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20 ring-4 ring-zinc-800">
              <AvatarImage 
                src={avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&size=80&background=random`}
                alt={user.username}
              />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl font-bold">
                {user.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <Label
              htmlFor="avatar-upload"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md cursor-pointer transition-colors text-sm font-medium"
            >
              📷 Upload avatar
              <Input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
                disabled={uploading}
              />
            </Label>
            {uploading && (
              <span className="text-sm text-zinc-400">Uploading...</span>
            )}
          </div>

          {/* Display Name */}
          <div className="space-y-2">
            <Label htmlFor="displayName" className="text-white">
              Display Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white"
              placeholder="Your display name"
              required
            />
          </div>

          {/* Email (read-only) */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              value={user.email || `${user.username}@local.com`}
              disabled
              className="bg-zinc-900 border-zinc-800 text-zinc-500"
            />
            <p className="text-xs text-zinc-500">Emails cannot be changed at this time.</p>
          </div>

          {/* Username (editable) */}
          <div className="space-y-2">
            <Label htmlFor="username" className="text-white">
              Username <span className="text-red-500">*</span>
            </Label>
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 text-lg">@</span>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                className="bg-zinc-900 border-zinc-800 text-white flex-1"
                placeholder="username"
                required
                minLength={3}
                maxLength={20}
              />
            </div>
            <p className="text-xs text-zinc-500">3-20 characters, letters, numbers and underscores only</p>
          </div>

          {/* Website */}
          <div className="space-y-2">
            <Label htmlFor="website" className="text-white">
              Website <span className="text-zinc-500">(optional)</span>
            </Label>
            <Input
              id="website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white"
              placeholder="my-portfolio.me"
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio" className="text-white">
              Bio <span className="text-zinc-500">(optional)</span>
            </Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white min-h-[100px]"
              placeholder=""
              maxLength={150}
            />
            <p className="text-xs text-zinc-500">{bio.length}/150</p>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="text-white">
              Location <span className="text-zinc-500">(optional)</span>
            </Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocationValue(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white"
              placeholder="Anywhere"
            />
          </div>

          {/* Invite Code */}
          <div className="space-y-2">
            <Label htmlFor="inviteCode" className="text-white">
              Invite Code <span className="text-zinc-500">(optional)</span> - Need help? Check out our{" "}
              <a href="#" className="text-blue-500 hover:underline">FAQ</a>
            </Label>
            <Input
              id="inviteCode"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white"
              placeholder=""
            />
          </div>

          {/* Coffee Badge Setting */}
          <div className="space-y-2">
            <Label htmlFor="coffeeBadge" className="text-white">
              Coffee Badge Setting - Whether to be displayed as a{" "}
              <span className="text-blue-500">supporter</span>
            </Label>
            <Select value={coffeeBadge} onValueChange={setCoffeeBadge}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                <SelectItem value="visible">Visible</SelectItem>
                <SelectItem value="hidden">Hidden</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Profile View Setting */}
          <div className="space-y-2">
            <Label htmlFor="profileView" className="text-white">
              Profile View Setting
            </Label>
            <Select value={profileView} onValueChange={setProfileView}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                <SelectItem value="portfolio">Portfolio</SelectItem>
                <SelectItem value="all">All Posts</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Account Type */}
          <div className="space-y-3">
            <Label className="text-white text-lg">Account Type</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="individual"
                  name="accountType"
                  value="individual"
                  checked={accountType === "individual"}
                  onChange={(e) => setAccountType(e.target.value)}
                  className="w-4 h-4 text-blue-600 bg-zinc-900 border-zinc-700 focus:ring-blue-600"
                />
                <Label htmlFor="individual" className="text-white font-normal cursor-pointer">
                  Individual
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="business"
                  name="accountType"
                  value="business"
                  checked={accountType === "business"}
                  onChange={(e) => setAccountType(e.target.value)}
                  className="w-4 h-4 text-blue-600 bg-zinc-900 border-zinc-700 focus:ring-blue-600"
                />
                <Label htmlFor="business" className="text-white font-normal cursor-pointer">
                  Business
                </Label>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="agreeTerms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-0.5 mr-3 select-none border-0 bg-zinc-800 px-1.5 py-0.5 text-xs font-bold text-zinc-800 outline-0 transition hover:cursor-pointer hover:bg-zinc-700 hover:text-zinc-700 focus:outline-0 w-4 h-4 rounded"
            />
            <Label htmlFor="agreeTerms" className="text-xs text-zinc-500 leading-relaxed cursor-pointer">
              I understand that Cara is still in beta, have read the{" "}
              <a href="#" className="text-blue-500 hover:underline">Cara About</a>,{" "}
              <a href="#" className="text-blue-500 hover:underline">FAQ</a>, and agree to our{" "}
              <a href="#" className="text-blue-500 hover:underline">AI Policy</a>,{" "}
              <a href="#" className="text-blue-500 hover:underline">Terms & Conditions</a> and{" "}
              <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>.
              {!agreeTerms && (
                <p className="text-red-500 mt-2">You must agree to our terms.</p>
              )}
            </Label>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              disabled={loading || !agreeTerms}
              className="bg-white hover:bg-zinc-200 text-black font-semibold px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
