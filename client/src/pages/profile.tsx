import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { Header } from "@/components/header";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useLocalAuth } from "@/lib/local-auth-context";
import { useToast } from "@/hooks/use-toast";
import { fetchWithAuth } from "@/lib/api-client";

interface UserProfile {
  username: string;
  displayName: string;
  bio?: string;
  location?: string;
  followingCount: number;
  followersCount: number;
  isFollowing: boolean;
  artworks: any[];
}

export default function ProfilePage() {
  const [, params] = useRoute("/profile/:username");
  const [, setLocation] = useLocation();
  const { user } = useLocalAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"portfolio" | "all" | "about" | "likes">("portfolio");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);

  const username = params?.username || user?.username;

  // Format number for display (1K, 10K, 100K, 1M)
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
  };

  useEffect(() => {
    if (username) {
      fetchProfile();
    }
  }, [username]);

  const fetchProfile = async () => {
    try {
      // Fetch user profile from API
      const response = await fetch(`/api/users/${username}`, {
        credentials: "include",
      });
      
      if (response.ok) {
        const profileData = await response.json();
        setProfile(profileData);
      } else if (response.status === 404) {
        setProfile(null);
      } else {
        throw new Error('Failed to fetch profile');
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  const isOwnProfile = user?.username === username;

  const handleFollow = async () => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to follow users",
        variant: "destructive",
      });
      return;
    }

    setFollowLoading(true);
    try {
      const endpoint = profile?.isFollowing 
        ? `/api/users/${username}/unfollow` 
        : `/api/users/${username}/follow`;
      
      const response = await fetchWithAuth(endpoint, {
        method: 'POST',
      });

      if (response.ok) {
        // Update profile state
        setProfile(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            isFollowing: !prev.isFollowing,
            followersCount: prev.isFollowing 
              ? prev.followersCount - 1 
              : prev.followersCount + 1,
          };
        });
        
        toast({
          description: profile?.isFollowing ? "Unfollowed" : "Following",
        });
      } else {
        const data = await response.json();
        toast({
          title: "Error",
          description: data.error || "Failed to update follow status",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error following user:', error);
      toast({
        title: "Error",
        description: "Failed to update follow status",
        variant: "destructive",
      });
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold text-white mb-2">User not found</h2>
          <p className="text-zinc-400">The profile you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          {/* Avatar */}
          <Avatar className="w-32 h-32 ring-4 ring-zinc-800">
            <AvatarImage 
              src={profile.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&size=128&background=random`} 
              alt={profile.displayName} 
            />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-4xl font-bold">
              {profile.displayName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">{profile.displayName}</h1>
                {profile.bio ? (
                  <p className="text-zinc-400 text-sm whitespace-pre-line">{profile.bio}</p>
                ) : (
                  <p className="text-zinc-400 text-sm">@{profile.username}</p>
                )}
              </div>
              {!isOwnProfile && (
                <Button 
                  className={`${
                    profile.isFollowing 
                      ? "bg-zinc-800 hover:bg-zinc-700 text-white" 
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                  onClick={handleFollow}
                  disabled={followLoading}
                >
                  {followLoading ? "..." : profile.isFollowing ? "Following" : "Follow"}
                </Button>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="text-white font-semibold">{formatNumber(profile.followingCount)}</span>
                <span className="text-zinc-400">Following</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-white font-semibold">{formatNumber(profile.followersCount)}</span>
                <span className="text-zinc-400">Followers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-zinc-800 mb-6">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("portfolio")}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === "portfolio"
                  ? "text-white"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              Portfolio
              {activeTab === "portfolio" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab("all")}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === "all"
                  ? "text-white"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              All posts
              {activeTab === "all" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab("about")}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === "about"
                  ? "text-white"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              About
              {activeTab === "about" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab("likes")}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === "likes"
                  ? "text-white"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              Likes
              {activeTab === "likes" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"></div>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === "portfolio" || activeTab === "all" ? (
          profile.artworks.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {profile.artworks.map((artwork) => (
                <div
                  key={artwork.id}
                  className="relative aspect-square bg-zinc-900 rounded overflow-hidden cursor-pointer hover:opacity-80 transition-opacity group"
                  onClick={() => {
                    const url = artwork.mediaType === 'video' 
                      ? `/${profile.username}/videos/${artwork.id}` 
                      : `/${profile.username}/photos/${artwork.id}`;
                    setLocation(url);
                  }}
                >
                  {artwork.mediaType === "video" ? (
                    artwork.thumbnailUrl ? (
                      // Show thumbnail image for video
                      <img
                        src={artwork.thumbnailUrl}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : artwork.imageUrl.includes('youtube.com') || artwork.imageUrl.includes('youtu.be') || artwork.imageUrl.includes('/embed/') ? (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-800">
                        <svg className="w-12 h-12 text-zinc-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                        </svg>
                      </div>
                    ) : (
                      <video
                        src={artwork.imageUrl}
                        className="w-full h-full object-cover"
                      />
                    )
                    ) : (
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                  
                  {/* Video play icon overlay */}
                  {artwork.mediaType === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-black bg-opacity-60 rounded-full p-3">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                  )}
                  
                  {/* Hover overlay with stats */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex items-center gap-4 text-white text-sm">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span>{artwork.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>{artwork.commentsCount || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-zinc-500">No artworks yet</p>
            </div>
          )
        ) : activeTab === "about" ? (
          <div className="text-zinc-300">
            <h3 className="text-white font-semibold mb-2">About</h3>
            <p className="whitespace-pre-line">{profile.bio || "No bio available"}</p>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-500">No liked posts yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
