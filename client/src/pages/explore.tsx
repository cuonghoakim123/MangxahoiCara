import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { EventsBanner } from "@/components/events-banner";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, List, LayoutGrid } from "lucide-react";
import type { Event } from "@shared/schema";

const artworkGrid = [
  { id: "1", imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=500&fit=crop", aspectRatio: 1.2 },
  { id: "2", imageUrl: "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "3", imageUrl: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400&h=600&fit=crop", aspectRatio: 0.67 },
  { id: "4", imageUrl: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "5", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=500&fit=crop", aspectRatio: 0.8 },
  { id: "6", imageUrl: "https://images.unsplash.com/photo-1573096108468-702f6014ef28?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "7", imageUrl: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400&h=500&fit=crop", aspectRatio: 0.85 },
  { id: "8", imageUrl: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=400&fit=crop", aspectRatio: 1.1 },
  { id: "9", imageUrl: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=400&h=600&fit=crop", aspectRatio: 0.7 },
  { id: "10", imageUrl: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "11", imageUrl: "https://images.unsplash.com/photo-1493210977798-4f655ac200a9?w=400&h=500&fit=crop", aspectRatio: 0.8 },
  { id: "12", imageUrl: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400&h=400&fit=crop", aspectRatio: 1.15 },
  { id: "13", imageUrl: "https://images.unsplash.com/photo-1558865869-c93f6f8482af?w=400&h=500&fit=crop", aspectRatio: 0.9 },
  { id: "14", imageUrl: "https://images.unsplash.com/photo-1555448248-2571daf6344b?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "15", imageUrl: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=600&fit=crop", aspectRatio: 0.75 },
  { id: "16", imageUrl: "https://images.unsplash.com/photo-1482160549825-59d1b23cb208?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "17", imageUrl: "https://images.unsplash.com/photo-1561059488-916d69792237?w=400&h=500&fit=crop", aspectRatio: 1.25 },
  { id: "18", imageUrl: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&h=400&fit=crop", aspectRatio: 0.95 },
  { id: "19", imageUrl: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&h=600&fit=crop", aspectRatio: 0.85 },
  { id: "20", imageUrl: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=400&h=400&fit=crop", aspectRatio: 0.7 },
  { id: "21", imageUrl: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=400&h=500&fit=crop", aspectRatio: 1.3 },
  { id: "22", imageUrl: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "23", imageUrl: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=400&h=600&fit=crop", aspectRatio: 1.5 },
  { id: "24", imageUrl: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "25", imageUrl: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400&h=500&fit=crop", aspectRatio: 0.8 },
  { id: "26", imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "27", imageUrl: "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=400&h=600&fit=crop", aspectRatio: 0.67 },
  { id: "28", imageUrl: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=400&h=400&fit=crop", aspectRatio: 1 },
  { id: "29", imageUrl: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=400&h=500&fit=crop", aspectRatio: 0.9 },
  { id: "30", imageUrl: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=400&h=400&fit=crop", aspectRatio: 1.1 },
  { id: "31", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop", aspectRatio: 0.75 },
  { id: "32", imageUrl: "https://images.unsplash.com/photo-1518173946687-a4c036bc613c?w=400&h=400&fit=crop", aspectRatio: 1 },
];

const latestDiscussions = [
  { id: "1", user: "Xander", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop", message: "It looks so... cared" },
  { id: "2", user: "Hanairo", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop", message: "@nasariie Oh, sorry I was mistaken. Y ..." },
  { id: "3", user: "Bri", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop", message: "This piece has a nice illustrative and c ..." },
  { id: "4", user: "Blaze", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop", message: "This is so nice, I love the color pallet ..." },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<"discover" | "following" | "latest">("discover");
  const [postFilter, setPostFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid");

  const { data: events = [], isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Events Banner */}
      <EventsBanner events={events} isLoading={eventsLoading} />
      
      {/* Discover/Following/Latest Tabs */}
      <div className="flex items-center justify-center gap-8 py-3 border-b border-zinc-800">
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "discover" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("discover")}
          data-testid="tab-discover"
        >
          Discover
        </button>
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "following" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("following")}
          data-testid="tab-following"
        >
          Following
        </button>
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "latest" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("latest")}
          data-testid="tab-latest"
        >
          Latest
        </button>
      </div>

      {/* Masonry Grid */}
      <div className="px-1 py-1">
        <div className="columns-4 md:columns-6 lg:columns-8 xl:columns-10 gap-1">
          {artworkGrid.map((artwork) => (
            <div 
              key={artwork.id} 
              className="break-inside-avoid mb-1 group cursor-pointer"
              data-testid={`artwork-${artwork.id}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={artwork.imageUrl}
                  alt={`Artwork ${artwork.id}`}
                  className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Filter Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-zinc-800 z-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Secondary Tabs */}
          <div className="flex items-center justify-center gap-8 py-2 border-b border-zinc-800/50">
            <button 
              className={`text-sm font-medium transition-colors ${activeTab === "discover" ? "text-white" : "text-zinc-500 hover:text-white"}`}
              onClick={() => setActiveTab("discover")}
            >
              Discover
            </button>
            <button 
              className={`text-sm font-medium transition-colors ${activeTab === "latest" ? "text-white" : "text-zinc-500 hover:text-white"}`}
              onClick={() => setActiveTab("latest")}
            >
              Latest
            </button>
          </div>
          
          {/* Filters and View Toggle */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              {["All", "Portfolio", "Timeline", "Text", "Reposts"].map((filter) => (
                <button
                  key={filter}
                  className={`px-3 py-1 text-xs rounded border transition-colors ${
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
            <div className="flex items-center gap-3">
              <span className="text-zinc-400 text-sm">View:</span>
              <button 
                className={`p-1 transition-colors ${viewMode === "list" ? "text-white" : "text-zinc-500 hover:text-white"}`}
                onClick={() => setViewMode("list")}
                data-testid="view-list"
              >
                <List className="w-4 h-4" />
              </button>
              <button 
                className={`p-1 transition-colors ${viewMode === "grid" ? "text-white" : "text-zinc-500 hover:text-white"}`}
                onClick={() => setViewMode("grid")}
                data-testid="view-grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              {/* Latest Discussions Sidebar Trigger */}
              <div className="hidden lg:flex items-center gap-3 ml-8 border-l border-zinc-800 pl-6">
                <span className="text-white text-sm font-medium">Latest Discussions</span>
                <div className="flex items-center gap-2">
                  {latestDiscussions.slice(0, 1).map((discussion) => (
                    <div key={discussion.id} className="flex items-center gap-2 text-zinc-400 text-xs">
                      <Avatar className="w-5 h-5">
                        <AvatarImage src={discussion.avatar} />
                        <AvatarFallback className="bg-zinc-800 text-[10px]">{discussion.user[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-white">{discussion.user}:</span>
                      <span className="truncate max-w-32">{discussion.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Padding for fixed bottom bar */}
      <div className="h-24" />
    </div>
  );
}
