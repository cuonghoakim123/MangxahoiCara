import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { EventsBanner } from "@/components/events-banner";
import { MasonryGrid } from "@/components/masonry-grid";
import { queryClient, apiRequest } from "@/lib/queryClient";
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
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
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
