import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { EventsBanner } from "@/components/events-banner";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Repeat2, Heart, Bookmark, Link2, MoreHorizontal, List, LayoutGrid, BadgeCheck, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Event } from "@shared/schema";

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
  stats: { comments: number; reposts: number; likes: number };
  isLiked: boolean;
  isBookmarked: boolean;
  isReposted: boolean;
}

const initialPosts: FeedPost[] = [
  {
    id: "1",
    author: {
      name: "Roger Witt",
      username: "rogerwitt",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      verified: false,
    },
    timeAgo: "2d",
    title: "Suki and Sokka",
    images: ["https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=650&h=600&fit=crop"],
    stats: { comments: 10, reposts: 17, likes: 206 },
    isLiked: false,
    isBookmarked: false,
    isReposted: false,
  },
  {
    id: "2",
    author: {
      name: "Gof",
      username: "gof",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      verified: false,
    },
    timeAgo: "24hr",
    title: "GM5",
    images: ["https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=650&h=600&fit=crop"],
    stats: { comments: 5, reposts: 8, likes: 142 },
    isLiked: false,
    isBookmarked: false,
    isReposted: false,
  },
  {
    id: "3",
    author: {
      name: "Yuumei Art",
      username: "yuumeiart",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "1d",
    title: "Winter Wonderland",
    images: ["https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=650&h=600&fit=crop"],
    stats: { comments: 89, reposts: 156, likes: 1247 },
    isLiked: true,
    isBookmarked: true,
    isReposted: false,
  },
  {
    id: "4",
    author: {
      name: "Nathan Fowkes",
      username: "nathanfowkes",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "3d",
    title: "Landscape Study",
    images: ["https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=650&h=600&fit=crop"],
    stats: { comments: 28, reposts: 19, likes: 423 },
    isLiked: false,
    isBookmarked: false,
    isReposted: false,
  },
  {
    id: "5",
    author: {
      name: "Kris Akitsuki",
      username: "krisakitsuki",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "5d",
    title: "Merry-Go-Unbound - Hand embroidered artwork",
    images: ["https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=650&h=600&fit=crop"],
    stats: { comments: 43, reposts: 34, likes: 274 },
    isLiked: false,
    isBookmarked: false,
    isReposted: false,
  },
];

const latestDiscussions = [
  { id: "1", user: "Xander", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop", message: "It looks so... cared but I don't know h ...", replies: 3, artworkAvatar: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=50&h=50&fit=crop" },
  { id: "2", user: "Bri", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop", message: "I honestly love the aesthetic in this pic ...", replies: 5, artworkAvatar: "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=50&h=50&fit=crop" },
  { id: "3", user: "SwageFrog", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop", message: "I got a Universal Turns storybook (like la ...", replies: 28, artworkAvatar: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=50&h=50&fit=crop" },
  { id: "4", user: "Hanairo", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop", message: "@nasariie Oh, sorry I was mistaken...", replies: 10, artworkAvatar: "https://images.unsplash.com/photo-1573096108468-702f6014ef28?w=50&h=50&fit=crop" },
  { id: "5", user: "Bri", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop", message: "This piece has a nice illustrative and c ...", replies: 7, artworkAvatar: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=50&h=50&fit=crop" },
];

const openTalk = [
  { id: "1", user: "Lilac Lapin", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop", message: "What's something nice that happened to you/you did recently? Anything that made ...", replies: 0, verified: false },
  { id: "2", user: "KianMarsRover", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop", message: "Do you treat different social media platforms the same? Or do all of your social ...", replies: 30, verified: false },
  { id: "3", user: "The Scorellator", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=50&h=50&fit=crop", message: "How are you people coming up with poses for character references? I've been str ...", replies: 36, verified: false },
  { id: "4", user: "leafdrink", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop", message: "do you ever add a good little piece of symbolism to an oc's design or lore and a ...", replies: 22, verified: false },
  { id: "5", user: "Hezla", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop", message: "What do you do when you completely lose motivation?", replies: 134, verified: true },
];

const latestHashtags = ["#fantasy", "#fanart", "#digitalart", "#illustration", "#characterdesign"];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<"discover" | "latest">("discover");
  const [postFilter, setPostFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [posts, setPosts] = useState<FeedPost[]>(initialPosts);
  const { toast } = useToast();

  const { data: events = [], isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const handleLike = (postId: string) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          const newIsLiked = !post.isLiked;
          return {
            ...post,
            isLiked: newIsLiked,
            stats: {
              ...post.stats,
              likes: newIsLiked ? post.stats.likes + 1 : post.stats.likes - 1
            }
          };
        }
        return post;
      })
    );
  };

  const handleBookmark = (postId: string) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          const newIsBookmarked = !post.isBookmarked;
          toast({
            description: newIsBookmarked ? "Added to bookmarks" : "Removed from bookmarks",
          });
          return { ...post, isBookmarked: newIsBookmarked };
        }
        return post;
      })
    );
  };

  const handleRepost = (postId: string) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          const newIsReposted = !post.isReposted;
          toast({
            description: newIsReposted ? "Reposted to your timeline" : "Removed repost",
          });
          return {
            ...post,
            isReposted: newIsReposted,
            stats: {
              ...post.stats,
              reposts: newIsReposted ? post.stats.reposts + 1 : post.stats.reposts - 1
            }
          };
        }
        return post;
      })
    );
  };

  const handleShare = (postId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
    toast({
      description: "Link copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Events Banner */}
      <EventsBanner events={events} isLoading={eventsLoading} />
      
      {/* Discover/Latest Tabs */}
      <div className="flex items-center justify-center gap-8 py-3 border-b border-zinc-800">
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "discover" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("discover")}
          data-testid="tab-discover"
        >
          Discover
        </button>
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "latest" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("latest")}
          data-testid="tab-latest"
        >
          Latest
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex gap-8">
          {/* Left Column - Feed */}
          <div className="flex-1 max-w-xl">
            {/* Filter Tabs and View Toggle */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                {["All", "Portfolio", "Timeline", "Text", "Reposts"].map((filter) => (
                  <button
                    key={filter}
                    className={`px-3 py-1 text-xs rounded border transition-all duration-200 ${
                      postFilter === filter 
                        ? "border-white text-white bg-white/10" 
                        : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white"
                    }`}
                    onClick={() => setPostFilter(filter)}
                    data-testid={`filter-${filter.toLowerCase()}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <span>View:</span>
                <button 
                  className={`p-1 transition-colors ${viewMode === "list" ? "text-white" : "hover:text-white"}`}
                  onClick={() => setViewMode("list")}
                  data-testid="view-list"
                >
                  <List className="w-4 h-4" />
                </button>
                <button 
                  className={`p-1 transition-colors ${viewMode === "grid" ? "text-white" : "hover:text-white"}`}
                  onClick={() => setViewMode("grid")}
                  data-testid="view-grid"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {posts.map((post) => (
                <article 
                  key={post.id} 
                  className="pb-6 border-b border-zinc-800 animate-in fade-in duration-300" 
                  data-testid={`post-${post.id}`}
                >
                  {/* Post Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8 ring-2 ring-transparent hover:ring-zinc-700 transition-all cursor-pointer">
                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                        <AvatarFallback className="bg-zinc-800 text-white text-xs">{post.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex items-center gap-1 text-sm flex-wrap">
                        <span className="text-white font-medium hover:underline cursor-pointer">{post.author.name}</span>
                        {post.author.verified && (
                          <BadgeCheck className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
                        )}
                        <span className="text-zinc-500">•</span>
                        <span className="text-zinc-500 hover:text-zinc-300 cursor-pointer transition-colors">@{post.author.username}</span>
                        <span className="text-zinc-500">•</span>
                        <span className="text-zinc-500">{post.timeAgo}</span>
                      </div>
                    </div>
                    <button 
                      className="text-zinc-500 hover:text-white p-1 transition-colors hover:bg-zinc-800 rounded" 
                      data-testid={`post-menu-${post.id}`}
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Post Title */}
                  {post.title && (
                    <p className="text-white text-sm mb-3 hover:text-zinc-300 cursor-pointer transition-colors">{post.title}</p>
                  )}

                  {/* Post Image */}
                  <div className="relative w-full overflow-hidden rounded mb-3 group">
                    <img
                      src={post.images[0]}
                      alt={post.title}
                      className="w-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>

                  {/* Post Stats/Actions */}
                  <div className="flex items-center gap-5 text-zinc-400">
                    <button 
                      className="flex items-center gap-1.5 hover:text-white transition-colors group" 
                      data-testid={`comment-${post.id}`}
                    >
                      <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">{post.stats.comments}</span>
                    </button>
                    <button 
                      className={`flex items-center gap-1.5 transition-colors group ${post.isReposted ? 'text-green-500' : 'hover:text-green-500'}`}
                      onClick={() => handleRepost(post.id)}
                      data-testid={`repost-${post.id}`}
                    >
                      <Repeat2 className={`w-4 h-4 group-hover:scale-110 transition-transform ${post.isReposted ? 'text-green-500' : ''}`} />
                      <span className="text-sm">{post.stats.reposts}</span>
                    </button>
                    <button 
                      className={`flex items-center gap-1.5 transition-colors group ${post.isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
                      onClick={() => handleLike(post.id)}
                      data-testid={`like-${post.id}`}
                    >
                      <Heart className={`w-4 h-4 group-hover:scale-110 transition-transform ${post.isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                      <span className="text-sm">{post.stats.likes}</span>
                    </button>
                    <button 
                      className={`transition-colors ml-auto ${post.isBookmarked ? 'text-yellow-500' : 'hover:text-white'}`}
                      onClick={() => handleBookmark(post.id)}
                      data-testid={`bookmark-${post.id}`}
                    >
                      <Bookmark className={`w-4 h-4 hover:scale-110 transition-transform ${post.isBookmarked ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                    </button>
                    <button 
                      className="hover:text-white transition-colors"
                      onClick={() => handleShare(post.id)}
                      data-testid={`share-${post.id}`}
                    >
                      <Link2 className="w-4 h-4 hover:scale-110 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="flex justify-center py-8">
              <button className="px-6 py-2 text-sm text-zinc-400 border border-zinc-700 rounded hover:border-zinc-500 hover:text-white transition-colors" data-testid="button-load-more">
                Load more
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            {/* Latest Discussions */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-4 text-sm">Latest Discussions</h3>
              <div className="space-y-3">
                {latestDiscussions.map((discussion) => (
                  <div 
                    key={discussion.id} 
                    className="flex items-start gap-2 group cursor-pointer p-2 -mx-2 rounded hover:bg-zinc-900/50 transition-colors" 
                    data-testid={`discussion-${discussion.id}`}
                  >
                    <Avatar className="w-6 h-6 flex-shrink-0">
                      <AvatarImage src={discussion.avatar} alt={discussion.user} />
                      <AvatarFallback className="bg-zinc-800 text-white text-[10px]">{discussion.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-snug">
                        <span className="text-white font-medium group-hover:text-blue-400 transition-colors">{discussion.user}:</span>{" "}
                        <span className="text-zinc-400">{discussion.message}</span>
                      </p>
                      <div className="flex items-center gap-1 mt-0.5 text-zinc-500 text-[10px]">
                        <MessageCircle className="w-2.5 h-2.5" />
                        <span>{discussion.replies}</span>
                      </div>
                    </div>
                    <Avatar className="w-6 h-6 flex-shrink-0 rounded">
                      <AvatarImage src={discussion.artworkAvatar} className="rounded object-cover" />
                      <AvatarFallback className="bg-zinc-800 rounded text-[10px]">A</AvatarFallback>
                    </Avatar>
                  </div>
                ))}
              </div>
              <button className="text-zinc-500 text-xs mt-3 hover:text-white transition-colors" data-testid="view-more-discussions">
                View more
              </button>
            </div>

            {/* Open Talk */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-4 text-sm">Open Talk</h3>
              <div className="space-y-3">
                {openTalk.map((talk) => (
                  <div 
                    key={talk.id} 
                    className="flex items-start gap-2 group cursor-pointer p-2 -mx-2 rounded hover:bg-zinc-900/50 transition-colors" 
                    data-testid={`talk-${talk.id}`}
                  >
                    <Avatar className="w-6 h-6 flex-shrink-0">
                      <AvatarImage src={talk.avatar} alt={talk.user} />
                      <AvatarFallback className="bg-zinc-800 text-white text-[10px]">{talk.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-snug">
                        <span className="text-white font-medium group-hover:text-blue-400 transition-colors">{talk.user}</span>
                        {talk.verified && (
                          <BadgeCheck className="w-3 h-3 text-blue-500 fill-blue-500 inline ml-0.5" />
                        )}
                        <span className="text-white font-medium">:</span>{" "}
                        <span className="text-zinc-400">{talk.message}</span>
                      </p>
                      <div className="flex items-center gap-1 mt-0.5 text-zinc-500 text-[10px]">
                        <MessageCircle className="w-2.5 h-2.5" />
                        <span>{talk.replies}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="text-zinc-500 text-xs mt-3 hover:text-white transition-colors" data-testid="view-more-talks">
                View more
              </button>
            </div>

            {/* Latest Hashtags */}
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm">Latest</h3>
              <div className="space-y-1.5">
                {latestHashtags.map((tag) => (
                  <a 
                    key={tag}
                    href={`/search?q=${tag.slice(1)}&type=posts`}
                    className="block text-blue-500 hover:text-blue-400 text-sm transition-colors hover:translate-x-1 transform duration-200"
                    data-testid={`hashtag-${tag.slice(1)}`}
                  >
                    {tag}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
