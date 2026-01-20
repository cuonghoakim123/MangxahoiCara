import { ArtworkCard } from "./artwork-card";
import type { Artwork } from "@shared/schema";

interface MasonryGridProps {
  artworks: Artwork[];
  isLoading?: boolean;
  onLike?: (id: string) => void;
}

function ArtworkSkeleton({ aspectRatio = 1 }: { aspectRatio?: number }) {
  return (
    <div className="bg-card rounded-lg overflow-hidden break-inside-avoid mb-4 animate-pulse">
      <div 
        className="bg-muted"
        style={{ aspectRatio }}
      />
      <div className="p-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-muted" />
          <div className="h-4 w-24 bg-muted rounded" />
        </div>
      </div>
    </div>
  );
}

export function MasonryGrid({ artworks, isLoading, onLike }: MasonryGridProps) {
  if (isLoading) {
    return (
      <div className="px-4 pb-8">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6 gap-4">
          {[1, 1.3, 0.8, 1.2, 0.9, 1.1, 1.4, 0.75, 1, 1.2, 0.85, 1.3, 1, 0.9, 1.15, 1.25].map((ratio, i) => (
            <ArtworkSkeleton key={i} aspectRatio={ratio} />
          ))}
        </div>
      </div>
    );
  }

  if (!artworks.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="mb-4 text-muted-foreground">
          <svg className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="text-lg font-medium mb-2">No artworks yet</h3>
        <p className="text-muted-foreground text-sm max-w-md">
          Follow some artists to see their work here, or explore the Discover tab to find amazing art.
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 pb-8">
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6 gap-4">
        {artworks.map((artwork) => (
          <ArtworkCard
            key={artwork.id}
            artwork={artwork}
            onLike={onLike}
          />
        ))}
      </div>
    </div>
  );
}
