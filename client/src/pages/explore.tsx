import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Header } from "@/components/header";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { VideoPlayer } from "@/components/video-player";
import { MessageCircle, Repeat2, Heart, Bookmark, MoreHorizontal, BadgeCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocalAuth } from "@/lib/local-auth-context";
import { fetchWithAuth } from "@/lib/api-client";

interface Artwork {
  id: string;
  title: string;
  artist: string;
  artistDisplayName?: string;
  artistAvatarUrl?: string | null;
  description: string | null;
  imageUrl: string;
  thumbnailUrl?: string | null;
  likes: number;
  views: number;
  commentsCount?: number;
  repostsCount?: number;
  createdAt: Date | string;
  mediaType?: string;
  isLiked?: boolean;
  isSaved?: boolean;
}

interface FeedPost {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  timeAgo: string;
  title: string;
  images: string[];
  thumbnailUrl?: string | null;
  mediaType?: string;
  stats: { comments: number; reposts: number; likes: number; views: number };
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt?: Date | string;
}

export default function ExplorePage() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const { user } = useLocalAuth();

  useEffect(() => {
    const homeTitle = "Cara Premium | Artist Social & Portfolio Platform";
    document.title = homeTitle;

    return () => {
      document.title = "Cara Premium";
    };
  }, []);

  const activeType =
    location.startsWith("/video") || location.startsWith("/explore/video")
      ? "video"
      : "image";

  useEffect(() => {
    // Keep homepage behavior consistent with the requested UI: Photos tab first.
    // Also redirect old /explore/* URLs to the new, shorter ones.
    let nextPath: string | null = null;

    if (location === "/" || location === "/explore") {
      nextPath = "/photos";
    } else if (location === "/explore/photos") {
      nextPath = "/photos";
    } else if (location === "/explore/video") {
      nextPath = "/video";
    }

    if (nextPath && nextPath !== location) {
      setLocation(nextPath);
    }
  }, [location, setLocation]);

  const {
    data: artworks = [],
    isLoading,
  } = useQuery<Artwork[]>({
    queryKey: ["/api/artworks"],
    queryFn: async () => {
      const response = await fetchWithAuth('/api/artworks');
      if (!response.ok) {
        throw new Error('Failed to fetch artworks');
      }
      return response.json();
    },
    // Cache artworks for a while so switching tabs / F5 feels instant
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (artworks.length > 0) {
      console.log('Processing artworks:', artworks.length);
      console.log('Video artworks:', artworks.filter(a => a.mediaType === 'video').length);
      
      const feedPosts: FeedPost[] = artworks.map((artwork) => {
        const artistName = artwork.artistDisplayName || String(artwork.artist || 'Unknown Artist');
        const artistUsername = String(artwork.artist || 'unknown').toLowerCase().replace(/\s+/g, '');
        const artistAvatar = artwork.artistAvatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(artistName)}&background=random`;
        
        const post = {
          id: artwork.id,
          author: {
            name: artistName,
            username: artistUsername,
            avatar: artistAvatar,
            verified: false,
          },
          timeAgo: getTimeAgo(artwork.createdAt),
          title: String(artwork.title || 'Untitled'),
          images: [artwork.imageUrl],
          thumbnailUrl: artwork.thumbnailUrl,
          mediaType: artwork.mediaType || 'image',
          stats: { 
            comments: Number(artwork.commentsCount) || 0, 
            reposts: Number(artwork.repostsCount) || 0, 
            likes: Number(artwork.likes) || 0,
            views: Number(artwork.views) || 0
          },
          isLiked: artwork.isLiked || false,
          isBookmarked: artwork.isSaved || false,
          createdAt: artwork.createdAt,
        };
        
        if (post.mediaType === 'video') {
          console.log('Video post:', {
            id: post.id,
            title: post.title,
            videoUrl: post.images[0],
            thumbnailUrl: post.thumbnailUrl,
            mediaType: post.mediaType
          });
        }
        
        return post;
      });
      
      console.log('Feed posts created:', feedPosts.length);
      console.log('Video posts:', feedPosts.filter(p => p.mediaType === 'video').length);
      
      setPosts(feedPosts);
    }
  }, [artworks]);

  const getTimeAgo = (date: Date | string) => {
    if (!date) return 'Just now';
    
    const postDate = new Date(date);
    return postDate.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handlePostClick = async (postId: string, mediaType?: string, username?: string) => {
    // Increment view count (only once per session)
    const viewedKey = `viewed_${postId}`;
    const hasViewed = sessionStorage.getItem(viewedKey);
    
    if (!hasViewed) {
      try {
        await fetch(`/api/artworks/${postId}/view`, {
          method: 'POST',
          credentials: 'include',
        });
        sessionStorage.setItem(viewedKey, 'true');
      } catch (error) {
        console.error('Error incrementing view:', error);
      }
    }

    // Navigate to post detail
    const userPath = username || 'user';
    if (mediaType === 'video') {
      setLocation(`/${userPath}/videos/${postId}`);
    } else {
      setLocation(`/${userPath}/photos/${postId}`);
    }
  };

  const handleLike = async (postId: string) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to like posts",
        variant: "destructive",
      });
      return;
    }

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const newIsLiked = !post.isLiked;
    const newLikes = newIsLiked ? post.stats.likes + 1 : post.stats.likes - 1;

    setPosts(prevPosts => 
      prevPosts.map(p => 
        p.id === postId 
          ? { ...p, isLiked: newIsLiked, stats: { ...p.stats, likes: newLikes } }
          : p
      )
    );

    try {
      const endpoint = newIsLiked ? `/api/artworks/${postId}/like` : `/api/artworks/${postId}/unlike`;
      const response = await fetchWithAuth(endpoint, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to like artwork');
      }
    } catch (error) {
      console.error('Error liking artwork:', error);
      setPosts(prevPosts => 
        prevPosts.map(p => 
          p.id === postId 
            ? { ...p, isLiked: !newIsLiked, stats: { ...p.stats, likes: post.stats.likes } }
            : p
        )
      );
      toast({
        title: "Error",
        description: "Failed to like post",
        variant: "destructive",
      });
    }
  };

  const handleBookmark = async (postId: string) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to save posts",
        variant: "destructive",
      });
      return;
    }

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const newIsBookmarked = !post.isBookmarked;

    try {
      const endpoint = newIsBookmarked ? `/api/artworks/${postId}/save` : `/api/artworks/${postId}/unsave`;
      const response = await fetchWithAuth(endpoint, {
        method: 'POST',
      });

      if (response.ok) {
        setPosts(prevPosts => 
          prevPosts.map(p => 
            p.id === postId ? { ...p, isBookmarked: newIsBookmarked } : p
          )
        );
        toast({
          description: newIsBookmarked ? "Added to bookmarks" : "Removed from bookmarks",
        });
      } else {
        const data = await response.json();
        if (response.status === 401) {
          toast({
            title: "Login required",
            description: "Please login to save posts",
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      console.error('Error bookmarking artwork:', error);
    }
  };

  const imagePosts = posts.filter((post) => !post.mediaType || post.mediaType === "image");
  const videoPosts = posts.filter((post) => post.mediaType === "video");
  const visiblePosts = activeType === "video" ? videoPosts : imagePosts;

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <div className="max-w-[1220px] mx-auto px-3 py-5">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 [column-fill:_balance]">
          {visiblePosts.map((post) => (
            <article key={post.id} className="break-inside-avoid mb-3">
              <div className="overflow-hidden rounded-xl bg-zinc-900 shadow-sm ring-1 ring-zinc-700/70">
                {post.mediaType === "video" ? (
                  <VideoPlayer
                    videoUrl={post.images[0]}
                    thumbnailUrl={post.thumbnailUrl || undefined}
                    title={post.title}
                    className="w-full aspect-video"
                  />
                ) : (
                  <img
                    src={post.images[0]}
                    alt={post.title}
                    className="w-full h-auto object-cover cursor-pointer"
                    loading="lazy"
                    onClick={() => handlePostClick(post.id, post.mediaType, post.author.username)}
                  />
                )}
              </div>

              <div className="mt-2 px-1 flex items-center justify-between gap-2">
                <div className="flex items-center min-w-0 gap-2">
                  <Avatar
                    className="w-6 h-6 cursor-pointer"
                    onClick={() => setLocation(`/profile/${post.author.username}`)}
                  >
                    <AvatarImage src={post.author.avatar} alt={post.author.name} />
                    <AvatarFallback className="bg-zinc-700 text-white text-[10px]">
                      {post.author.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 leading-tight">
                    <p
                      className="text-[12px] text-zinc-100 font-medium truncate cursor-pointer"
                      onClick={() => handlePostClick(post.id, post.mediaType, post.author.username)}
                    >
                      {post.title}
                    </p>
                    <p className="text-[11px] text-zinc-400 truncate">{post.author.name}</p>
                  </div>
                </div>
                <span className="text-[10px] text-zinc-500 whitespace-nowrap">{post.timeAgo}</span>
              </div>
            </article>
          ))}
        </div>

        {!isLoading && visiblePosts.length === 0 && (
          <></>
        )}
      </div>
    </div>
  );
}
