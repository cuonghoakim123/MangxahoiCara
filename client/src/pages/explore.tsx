import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { EventsBanner } from "@/components/events-banner";
import { MasonryGrid } from "@/components/masonry-grid";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Repeat2, Heart, Bookmark, Link2, MoreHorizontal, List, Grid3X3 } from "lucide-react";
import type { FeedTab, Artwork, Event } from "@shared/schema";

const socialPosts = [
  {
    id: "1",
    author: {
      name: "Kris Akitsuki Embroidery Art",
      username: "krisakitsuki",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    timeAgo: "3d",
    title: "Merry-Go-Unbound !",
    description: "This art is all hand embroidered.\nSize of the work: Approximately 85cm in diameter.",
    images: [
      "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1518173946687-a4c036bc613c?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    ],
    stats: { comments: 43, reposts: 34, likes: 274 },
  },
  {
    id: "2",
    author: {
      name: "Roger Witt",
      username: "rogerwitt",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    timeAgo: "2d",
    title: "Digital Landscapes",
    description: "New series exploring surreal digital landscapes.",
    images: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400&h=300&fit=crop",
    ],
    stats: { comments: 28, reposts: 19, likes: 156 },
  },
];

const latestDiscussions = [
  { id: "1", user: "Hanairo", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop", message: "@nasariie Oh, sorry I was mistaken. 🌙 Y ...", replies: 10 },
  { id: "2", user: "Bri", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop", message: "This piece has a nice illustrative and c ...", replies: 7 },
  { id: "3", user: "Blaze", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop", message: "This is so nice, I love the color pallet ...", replies: 1 },
  { id: "4", user: "Alena Vyshemirskaia", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop", message: "@ufogabb Thank you :)", replies: 2 },
  { id: "5", user: "Will", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop", message: "It's gonna blow everyone's mind when the ...", replies: 6 },
];

const openTalk = [
  { id: "1", user: "KianMarsRover", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop", message: "Do you treat different social media platforms the same? Or do all of your social ...", replies: 30 },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<FeedTab>("discover");
  const [feedView, setFeedView] = useState<"discover" | "latest">("discover");
  const [postFilter, setPostFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const { data: events = [], isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const { data: artworks = [], isLoading: artworksLoading } = useQuery<Artwork[]>({
    queryKey: [`/api/artworks?tab=${activeTab}`],
  });

  const likeMutation = useMutation({
    mutationFn: async (artworkId: string) => {
      return apiRequest("POST", `/api/artworks/${artworkId}/like`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/artworks?tab=${activeTab}`] });
    },
  });

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="border-b border-zinc-800">
        <div className="flex items-center justify-center gap-1 py-2">
          <Button
            variant={activeTab === "discover" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("discover")}
            className={`text-sm ${activeTab === "discover" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}
            data-testid="tab-discover"
          >
            Discover
          </Button>
          <Button
            variant={activeTab === "following" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("following")}
            className={`text-sm ${activeTab === "following" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}
            data-testid="tab-following"
          >
            Following
          </Button>
          <Button
            variant={activeTab === "latest" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("latest")}
            className={`text-sm ${activeTab === "latest" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}
            data-testid="tab-latest"
          >
            Latest
          </Button>
        </div>
      </div>
      
      <main>
        <EventsBanner events={events} isLoading={eventsLoading} />
        <MasonryGrid 
          artworks={artworks} 
          isLoading={artworksLoading}
          onLike={(id) => likeMutation.mutate(id)}
        />
        
        {/* Social Feed Section */}
        <div className="border-t border-zinc-800 mt-8">
          {/* Discover/Latest tabs */}
          <div className="flex items-center justify-center gap-8 py-4 border-b border-zinc-800">
            <button 
              className={`text-sm font-medium ${feedView === "discover" ? "text-white" : "text-zinc-500 hover:text-white"}`}
              onClick={() => setFeedView("discover")}
              data-testid="feed-discover"
            >
              Discover
            </button>
            <button 
              className={`text-sm font-medium ${feedView === "latest" ? "text-white" : "text-zinc-500 hover:text-white"}`}
              onClick={() => setFeedView("latest")}
              data-testid="feed-latest"
            >
              Latest
            </button>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex gap-8">
              {/* Main Feed */}
              <div className="flex-1 max-w-2xl">
                {/* Filter tabs and view toggle */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    {["All", "Portfolio", "Timeline", "Text", "Reposts"].map((filter) => (
                      <button
                        key={filter}
                        className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                          postFilter === filter 
                            ? "border-white text-white" 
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
                      className={`p-1 ${viewMode === "list" ? "text-white" : "hover:text-white"}`}
                      onClick={() => setViewMode("list")}
                      data-testid="view-list"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button 
                      className={`p-1 ${viewMode === "grid" ? "text-white" : "hover:text-white"}`}
                      onClick={() => setViewMode("grid")}
                      data-testid="view-grid"
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Posts */}
                <div className="space-y-6">
                  {socialPosts.map((post) => (
                    <div key={post.id} className="border-b border-zinc-800 pb-6" data-testid={`post-${post.id}`}>
                      {/* Post header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={post.author.avatar} alt={post.author.name} />
                            <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-medium text-sm">{post.author.name}</span>
                              <span className="text-zinc-500 text-sm">•</span>
                              <span className="text-zinc-500 text-sm">@{post.author.username}</span>
                              <span className="text-zinc-500 text-sm">•</span>
                              <span className="text-zinc-500 text-sm">{post.timeAgo}</span>
                            </div>
                          </div>
                        </div>
                        <button className="text-zinc-500 hover:text-white" data-testid={`post-menu-${post.id}`}>
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Post content */}
                      <div className="mb-4">
                        <h3 className="text-white font-semibold mb-2">{post.title}</h3>
                        <p className="text-zinc-300 text-sm whitespace-pre-line">{post.description}</p>
                      </div>

                      {/* Images grid */}
                      <div className="relative mb-4">
                        <div className={`grid gap-1 rounded-lg overflow-hidden ${post.images.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                          {post.images.slice(0, 4).map((img, idx) => (
                            <img
                              key={idx}
                              src={img}
                              alt={`${post.title} image ${idx + 1}`}
                              className="w-full h-40 object-cover"
                            />
                          ))}
                        </div>
                        {post.images.length > 1 && (
                          <button className="absolute bottom-3 right-3 bg-white text-black px-4 py-1.5 rounded text-sm font-medium hover:bg-zinc-200 transition-colors" data-testid={`view-more-${post.id}`}>
                            View More
                          </button>
                        )}
                      </div>

                      {/* Post stats */}
                      <div className="flex items-center gap-6 text-zinc-400">
                        <button className="flex items-center gap-2 hover:text-white transition-colors" data-testid={`comment-${post.id}`}>
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-sm">{post.stats.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 hover:text-white transition-colors" data-testid={`repost-${post.id}`}>
                          <Repeat2 className="w-4 h-4" />
                          <span className="text-sm">{post.stats.reposts}</span>
                        </button>
                        <button className="flex items-center gap-2 hover:text-white transition-colors" data-testid={`like-${post.id}`}>
                          <Heart className="w-4 h-4" />
                          <span className="text-sm">{post.stats.likes}</span>
                        </button>
                        <button className="hover:text-white transition-colors" data-testid={`bookmark-${post.id}`}>
                          <Bookmark className="w-4 h-4" />
                        </button>
                        <button className="hover:text-white transition-colors" data-testid={`share-${post.id}`}>
                          <Link2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="hidden lg:block w-80">
                {/* Latest Discussions */}
                <div className="mb-8">
                  <h3 className="text-white font-semibold mb-4">Latest Discussions</h3>
                  <div className="space-y-4">
                    {latestDiscussions.map((discussion) => (
                      <div key={discussion.id} className="flex items-start gap-3" data-testid={`discussion-${discussion.id}`}>
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={discussion.avatar} alt={discussion.user} />
                          <AvatarFallback>{discussion.user[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">
                            <span className="text-white font-medium">{discussion.user}:</span>{" "}
                            <span className="text-zinc-400">{discussion.message}</span>
                          </p>
                          <div className="flex items-center gap-1 mt-1 text-zinc-500 text-xs">
                            <MessageCircle className="w-3 h-3" />
                            <span>{discussion.replies}</span>
                          </div>
                        </div>
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={`https://images.unsplash.com/photo-${1500000000000 + parseInt(discussion.id) * 100000}?w=50&h=50&fit=crop`} />
                          <AvatarFallback>A</AvatarFallback>
                        </Avatar>
                      </div>
                    ))}
                  </div>
                  <button className="text-zinc-400 text-sm mt-3 hover:text-white transition-colors" data-testid="view-more-discussions">
                    View more
                  </button>
                </div>

                {/* Open Talk */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Open Talk</h3>
                  <div className="space-y-4">
                    {openTalk.map((talk) => (
                      <div key={talk.id} className="flex items-start gap-3" data-testid={`talk-${talk.id}`}>
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={talk.avatar} alt={talk.user} />
                          <AvatarFallback>{talk.user[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">
                            <span className="text-white font-medium">{talk.user}:</span>{" "}
                            <span className="text-zinc-400">{talk.message}</span>
                          </p>
                          <div className="flex items-center gap-1 mt-1 text-zinc-500 text-xs">
                            <MessageCircle className="w-3 h-3" />
                            <span>{talk.replies}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
