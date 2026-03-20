import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { Heart, MessageCircle, Repeat2, Bookmark } from "lucide-react";
import { useLocation } from "wouter";
import { useLocalAuth } from "@/lib/local-auth-context";
import { fetchWithAuth } from "@/lib/api-client";

interface ArtworkData {
  id: string;
  title: string;
  artist: string;
  artistDisplayName?: string;
  artistAvatarUrl?: string | null;
  description: string | null;
  imageUrl: string;
  mediaType: string;
  likes: number;
  views: number;
  commentsCount: number;
  repostsCount: number;
  createdAt: string;
  savedAt: string;
}

export default function SavedPage() {
  const [, setLocation] = useLocation();
  const { user } = useLocalAuth();
  const [savedArtworks, setSavedArtworks] = useState<ArtworkData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      console.log('No user, redirecting to login');
      setLocation("/login");
      return;
    }
    console.log('User found:', user);
    fetchSavedArtworks();
  }, [user]);

  const fetchSavedArtworks = async () => {
    try {
      console.log('Fetching saved artworks...');
      const response = await fetchWithAuth("/api/artworks/saved/all");
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Saved artworks data:', data);
        setSavedArtworks(data);
      } else {
        const errorData = await response.json();
        console.error('Error response:', errorData);
      }
    } catch (error) {
      console.error("Error fetching saved artworks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (artworkId: string) => {
    try {
      const response = await fetchWithAuth(`/api/artworks/${artworkId}/unsave`, {
        method: "POST",
      });

      if (response.ok) {
        // Remove from list
        setSavedArtworks(prev => prev.filter(artwork => artwork.id !== artworkId));
      }
    } catch (error) {
      console.error("Error unsaving artwork:", error);
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getYouTubeEmbedUrl = (url: string) => {
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/;
    const match = url.match(youtubeRegex);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Saved Posts</h1>
          <p className="text-zinc-400">
            {savedArtworks.length} {savedArtworks.length === 1 ? "post" : "posts"} saved
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        ) : savedArtworks.length === 0 ? (
          <div className="text-center py-20">
            <Bookmark className="h-16 w-16 mx-auto mb-4 text-zinc-600" />
            <h2 className="text-2xl font-semibold mb-2">No saved posts yet</h2>
            <p className="text-zinc-400">
              Save posts to view them here later
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedArtworks.map((artwork) => (
              <div
                key={artwork.id}
                className="bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                {/* Media */}
                <div
                  className="relative aspect-square bg-zinc-800 cursor-pointer"
                  onClick={() => {
                    const username = artwork.artist.toLowerCase().replace(/\s+/g, '');
                    const url = artwork.mediaType === 'video' 
                      ? `/${username}/videos/${artwork.id}` 
                      : `/${username}/photos/${artwork.id}`;
                    setLocation(url);
                  }}
                >
                  {artwork.mediaType === "video" ? (
                    <iframe
                      src={getYouTubeEmbedUrl(artwork.imageUrl)}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-semibold text-lg mb-1 cursor-pointer hover:text-zinc-300 transition-colors truncate"
                        onClick={() => {
                          const username = artwork.artist.toLowerCase().replace(/\s+/g, '');
                          const url = artwork.mediaType === 'video' 
                            ? `/${username}/videos/${artwork.id}` 
                            : `/${username}/photos/${artwork.id}`;
                          setLocation(url);
                        }}
                      >
                        {artwork.title}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        <span 
                          className="hover:text-zinc-200 cursor-pointer transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            const username = artwork.artist.toLowerCase().replace(/\s+/g, '');
                            setLocation(`/profile/${username}`);
                          }}
                        >
                          {artwork.artistDisplayName || artwork.artist}
                        </span> · <span 
                          className="hover:text-blue-400 cursor-pointer transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            const username = artwork.artist.toLowerCase().replace(/\s+/g, '');
                            const url = artwork.mediaType === 'video' 
                              ? `/${username}/videos/${artwork.id}` 
                              : `/${username}/photos/${artwork.id}`;
                            setLocation(url);
                          }}
                        >
                          {getTimeAgo(artwork.createdAt)}
                        </span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleUnsave(artwork.id)}
                      className="ml-2 p-2 hover:bg-zinc-800 rounded-full transition-colors"
                      title="Unsave"
                    >
                      <Bookmark className="h-5 w-5 fill-current text-blue-500" />
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-zinc-400">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{artwork.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{artwork.commentsCount}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Repeat2 className="h-4 w-4" />
                      <span>{artwork.repostsCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
