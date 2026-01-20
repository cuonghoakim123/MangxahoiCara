import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { EventsBanner } from "@/components/events-banner";
import { MasonryGrid } from "@/components/masonry-grid";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import type { FeedTab, Artwork, Event } from "@shared/schema";

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<FeedTab>("discover");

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
      </main>
    </div>
  );
}
