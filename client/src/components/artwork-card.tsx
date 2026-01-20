import { Heart, MessageCircle, Share2, MoreHorizontal, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import type { Artwork } from "@shared/schema";

interface ArtworkCardProps {
  artwork: Artwork;
  onLike?: (id: string) => void;
}

export function ArtworkCard({ artwork, onLike }: ArtworkCardProps) {
  const [showContent, setShowContent] = useState(!artwork.hasContentWarning);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(artwork.isLiked);
  const [likesCount, setLikesCount] = useState(artwork.likesCount);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
    onLike?.(artwork.id);
  };

  return (
    <div 
      className="group relative bg-card rounded-lg overflow-hidden break-inside-avoid mb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`artwork-card-${artwork.id}`}
    >
      <div className="relative">
        {artwork.hasContentWarning && !showContent ? (
          <div 
            className="aspect-square bg-muted flex flex-col items-center justify-center p-6 text-center"
            style={{ aspectRatio: artwork.aspectRatio || 1 }}
          >
            <EyeOff className="h-8 w-8 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground mb-3">Content Warning</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowContent(true)}
              data-testid={`button-show-content-${artwork.id}`}
            >
              <Eye className="h-4 w-4 mr-1" />
              Show
            </Button>
          </div>
        ) : (
          <>
            <img
              src={artwork.imageUrl}
              alt={artwork.title}
              className="w-full h-auto object-cover"
              loading="lazy"
              style={{ aspectRatio: artwork.aspectRatio || 'auto' }}
            />
            
            <div 
              className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-200 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <div 
              className={`absolute bottom-0 left-0 right-0 p-3 transition-opacity duration-200 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white"
                    onClick={handleLike}
                    data-testid={`button-like-${artwork.id}`}
                  >
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white"
                    data-testid={`button-comment-${artwork.id}`}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white"
                    data-testid={`button-share-${artwork.id}`}
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white"
                  data-testid={`button-more-${artwork.id}`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {artwork.hasContentWarning && showContent && (
              <Button
                variant="secondary"
                size="sm"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => setShowContent(false)}
                data-testid={`button-hide-content-${artwork.id}`}
              >
                <EyeOff className="h-3 w-3 mr-1" />
                Hide
              </Button>
            )}
          </>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-center gap-2">
          <Avatar className="h-7 w-7" data-testid={`avatar-artist-${artwork.artist.id}`}>
            <AvatarImage src={artwork.artist.avatarUrl} alt={artwork.artist.displayName} />
            <AvatarFallback>{artwork.artist.displayName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <a 
              href={`/artist/${artwork.artist.username}`}
              className="text-sm font-medium hover:underline truncate block"
              data-testid={`link-artist-${artwork.artist.id}`}
            >
              {artwork.artist.displayName}
            </a>
          </div>
          {artwork.artist.verified && (
            <Badge variant="secondary" className="text-xs px-1.5 py-0">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </Badge>
          )}
        </div>
        
        {(likesCount > 0 || artwork.commentsCount > 0) && (
          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
            {likesCount > 0 && (
              <span className="flex items-center gap-1">
                <Heart className="h-3 w-3" />
                {likesCount}
              </span>
            )}
            {artwork.commentsCount > 0 && (
              <span className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                {artwork.commentsCount}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
