import { useState } from "react";
import { Play } from "lucide-react";

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  title?: string;
  className?: string;
  thumbnailFit?: "cover" | "contain";
}

export function VideoPlayer({ videoUrl, thumbnailUrl, title, className = "", thumbnailFit = "cover" }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract iframe src from embed code
  const extractIframeSrc = (embedCode: string): string | null => {
    if (!embedCode) return null;
    
    // If it's already a URL, return it
    if (embedCode.startsWith('http://') || embedCode.startsWith('https://')) {
      return embedCode;
    }
    
    // Extract src from iframe tag
    const srcMatch = embedCode.match(/src=["']([^"']+)["']/);
    if (srcMatch && srcMatch[1]) {
      return srcMatch[1];
    }
    
    return null;
  };

  // Detect video platform and get embed URL
  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    
    console.log('Processing video URL:', url);
    
    // Extract iframe src if it's embed code
    const extractedUrl = extractIframeSrc(url);
    if (extractedUrl && extractedUrl !== url) {
      console.log('Extracted URL from embed code:', extractedUrl);
      url = extractedUrl;
    }
    
    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let videoId = null;
      
      if (url.includes('/embed/')) {
        const embedMatch = url.match(/\/embed\/([a-zA-Z0-9_-]+)/);
        if (embedMatch && embedMatch[1]) {
          videoId = embedMatch[1];
        }
      } else if (url.includes('youtube.com/watch?v=')) {
        const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
        if (watchMatch && watchMatch[1]) {
          videoId = watchMatch[1];
        }
      } else if (url.includes('youtu.be/')) {
        const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
        if (shortMatch && shortMatch[1]) {
          videoId = shortMatch[1];
        }
      }
      
      if (videoId) {
        const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        console.log('YouTube embed URL:', embedUrl);
        return embedUrl;
      }
    }
    
    // Vimeo
    if (url.includes('vimeo.com')) {
      let videoId = null;
      
      if (url.includes('player.vimeo.com/video/')) {
        const embedMatch = url.match(/video\/(\d+)/);
        if (embedMatch && embedMatch[1]) {
          videoId = embedMatch[1];
        }
      } else if (url.includes('vimeo.com/')) {
        const match = url.match(/vimeo\.com\/(\d+)/);
        if (match && match[1]) {
          videoId = match[1];
        }
      }
      
      if (videoId) {
        const embedUrl = `https://player.vimeo.com/video/${videoId}?autoplay=1`;
        console.log('Vimeo embed URL:', embedUrl);
        return embedUrl;
      }
    }
    
    // Bunny.net / mediadelivery.net
    if (url.includes('mediadelivery.net') || url.includes('iframe.mediadelivery.net')) {
      // Already an embed URL, just ensure autoplay
      if (url.includes('iframe.mediadelivery.net/embed/')) {
        // Add or update autoplay parameter
        const urlObj = new URL(url);
        urlObj.searchParams.set('autoplay', 'true');
        const embedUrl = urlObj.toString();
        console.log('Bunny.net embed URL:', embedUrl);
        return embedUrl;
      }
    }
    
    // Generic iframe embed URLs (Dailymotion, Wistia, etc.)
    if (url.includes('/embed/') || url.includes('player.')) {
      console.log('Generic embed URL:', url);
      return url;
    }
    
    // Direct video file
    if (url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)) {
      console.log('Direct video file:', url);
      return url;
    }
    
    console.log('Unknown video format, returning original URL:', url);
    return url;
  };

  // Get thumbnail based on platform
  const getThumbnail = (url: string) => {
    if (!url) return null;
    
    // Extract iframe src if it's embed code
    const extractedUrl = extractIframeSrc(url);
    if (extractedUrl) {
      url = extractedUrl;
    }
    
    // YouTube thumbnail
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let videoId = null;
      
      if (url.includes('/embed/')) {
        const embedMatch = url.match(/\/embed\/([a-zA-Z0-9_-]+)/);
        if (embedMatch && embedMatch[1]) {
          videoId = embedMatch[1];
        }
      } else if (url.includes('youtube.com/watch?v=')) {
        const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
        if (watchMatch && watchMatch[1]) {
          videoId = watchMatch[1];
        }
      } else if (url.includes('youtu.be/')) {
        const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
        if (shortMatch && shortMatch[1]) {
          videoId = shortMatch[1];
        }
      }
      
      if (videoId) {
        return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      }
    }
    
    // Vimeo thumbnail would require API call, skip for now
    
    return null;
  };

  const embedUrl = getEmbedUrl(videoUrl);
  const defaultThumbnail = getThumbnail(videoUrl);
  const displayThumbnail = thumbnailUrl || defaultThumbnail;
  const isDirectVideo = embedUrl && embedUrl.match(/\.(mp4|webm|ogg|mov)(\?|$)/i);

  console.log('VideoPlayer render:', { 
    videoUrl, 
    embedUrl, 
    displayThumbnail, 
    isPlaying,
    isDirectVideo,
    thumbnailUrl 
  });

  // If already playing, show the video/iframe
  if (isPlaying) {
    return (
      <div className={className}>
        {isDirectVideo ? (
          <video
            src={embedUrl}
            controls
            autoPlay
            className="w-full h-full"
            title={title || "Video player"}
          />
        ) : (
          <iframe
            src={embedUrl || videoUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            title={title || "Video player"}
          />
        )}
      </div>
    );
  }

  // Show thumbnail with play button
  return (
    <button 
      type="button"
      className={`relative ${className} bg-black block w-full`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Play button clicked');
        setIsPlaying(true);
      }}
    >
      {displayThumbnail ? (
        <img
          src={displayThumbnail}
          alt={title || "Video thumbnail"}
          className={`w-full h-full ${thumbnailFit === "contain" ? "object-contain" : "object-cover"}`}
          loading="lazy"
          onError={(e) => {
            // If maxresdefault fails, try hqdefault
            const img = e.target as HTMLImageElement;
            if (img.src.includes('maxresdefault')) {
              console.log('Thumbnail failed, trying hqdefault');
              img.src = img.src.replace('maxresdefault', 'hqdefault');
            }
          }}
        />
      ) : (
        <div className="w-full h-full bg-zinc-900 flex items-center justify-center min-h-[300px]">
          <Play className="w-16 h-16 text-zinc-600" />
        </div>
      )}
      
      {/* Play button overlay */}
      <div 
        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-40 transition-all pointer-events-none"
      >
        <div className="bg-red-600 rounded-full p-4 hover:scale-110 transition-transform shadow-lg">
          <Play className="w-8 h-8 text-white fill-white" />
        </div>
      </div>
    </button>
  );
}
