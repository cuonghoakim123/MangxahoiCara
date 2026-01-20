import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/header";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BadgeCheck, Users, Image, MessageSquare, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockSearchResults = {
  artists: [
    { id: "1", name: "Yuumei Art", username: "yuumeiart", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop", verified: true, followers: "125K" },
    { id: "2", name: "Nathan Fowkes", username: "nathanfowkes", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop", verified: true, followers: "89.4K" },
    { id: "3", name: "Kris Akitsuki", username: "krisakitsuki", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", verified: true, followers: "45.2K" },
  ],
  posts: [
    { id: "1", author: "Roger Witt", username: "rogerwitt", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop", title: "Suki and Sokka", image: "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=400&h=300&fit=crop" },
    { id: "2", author: "Gof", username: "gof", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", title: "GM5", image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400&h=300&fit=crop" },
  ],
  hashtags: [
    { tag: "#fantasy", count: "12.5K posts" },
    { tag: "#fanart", count: "8.2K posts" },
    { tag: "#digitalart", count: "45.1K posts" },
  ],
};

export default function SearchPage() {
  const [location] = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const query = searchParams.get("q") || "";

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-semibold text-white mb-2">
          Search results for "{query}"
        </h1>
        <p className="text-zinc-400 text-sm mb-6">
          Found {mockSearchResults.artists.length + mockSearchResults.posts.length + mockSearchResults.hashtags.length} results
        </p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-zinc-900 border border-zinc-800 mb-6">
            <TabsTrigger value="all" className="data-[state=active]:bg-zinc-800" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="artists" className="data-[state=active]:bg-zinc-800" data-testid="tab-artists">Artists</TabsTrigger>
            <TabsTrigger value="posts" className="data-[state=active]:bg-zinc-800" data-testid="tab-posts">Posts</TabsTrigger>
            <TabsTrigger value="hashtags" className="data-[state=active]:bg-zinc-800" data-testid="tab-hashtags">Hashtags</TabsTrigger>
          </TabsList>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
            </div>
          ) : (
            <>
              <TabsContent value="all" className="space-y-8">
                {/* Artists Section */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-4 h-4 text-zinc-400" />
                    <h2 className="text-white font-medium">Artists</h2>
                  </div>
                  <div className="space-y-3">
                    {mockSearchResults.artists.map((artist) => (
                      <div key={artist.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-900/50 transition-colors cursor-pointer" data-testid={`artist-${artist.id}`}>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={artist.avatar} />
                            <AvatarFallback className="bg-zinc-800">{artist.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-1">
                              <span className="text-white font-medium text-sm">{artist.name}</span>
                              {artist.verified && <BadgeCheck className="w-4 h-4 text-blue-500 fill-blue-500" />}
                            </div>
                            <span className="text-zinc-500 text-xs">@{artist.username} • {artist.followers} followers</span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800" data-testid={`follow-${artist.id}`}>
                          Follow
                        </Button>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Posts Section */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <Image className="w-4 h-4 text-zinc-400" />
                    <h2 className="text-white font-medium">Posts</h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {mockSearchResults.posts.map((post) => (
                      <div key={post.id} className="group cursor-pointer" data-testid={`post-${post.id}`}>
                        <div className="relative overflow-hidden rounded-lg aspect-square">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Avatar className="w-5 h-5">
                            <AvatarImage src={post.avatar} />
                            <AvatarFallback className="bg-zinc-800 text-[10px]">{post.author[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-zinc-400 text-xs truncate">{post.author}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Hashtags Section */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <MessageSquare className="w-4 h-4 text-zinc-400" />
                    <h2 className="text-white font-medium">Hashtags</h2>
                  </div>
                  <div className="space-y-2">
                    {mockSearchResults.hashtags.map((hashtag) => (
                      <div key={hashtag.tag} className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-900/50 transition-colors cursor-pointer" data-testid={`hashtag-${hashtag.tag}`}>
                        <span className="text-blue-500 font-medium">{hashtag.tag}</span>
                        <span className="text-zinc-500 text-sm">{hashtag.count}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </TabsContent>

              <TabsContent value="artists">
                <div className="space-y-3">
                  {mockSearchResults.artists.map((artist) => (
                    <div key={artist.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-900/50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={artist.avatar} />
                          <AvatarFallback className="bg-zinc-800">{artist.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="text-white font-medium">{artist.name}</span>
                            {artist.verified && <BadgeCheck className="w-4 h-4 text-blue-500 fill-blue-500" />}
                          </div>
                          <span className="text-zinc-500 text-sm">@{artist.username} • {artist.followers} followers</span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800">
                        Follow
                      </Button>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="posts">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {mockSearchResults.posts.map((post) => (
                    <div key={post.id} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-lg aspect-square">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <p className="text-white text-sm mt-2 truncate">{post.title}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="hashtags">
                <div className="space-y-2">
                  {mockSearchResults.hashtags.map((hashtag) => (
                    <div key={hashtag.tag} className="flex items-center justify-between p-4 rounded-lg hover:bg-zinc-900/50 transition-colors cursor-pointer border border-zinc-800">
                      <span className="text-blue-500 font-medium text-lg">{hashtag.tag}</span>
                      <span className="text-zinc-500">{hashtag.count}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </>
          )}
        </Tabs>
      </div>
    </div>
  );
}
