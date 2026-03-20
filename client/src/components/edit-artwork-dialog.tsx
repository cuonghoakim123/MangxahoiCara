import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Image as ImageIcon, Video, Music, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { fetchWithAuth } from "@/lib/api-utils";

interface EditArtworkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  artwork: {
    id: string;
    title: string;
    description?: string;
    imageUrl: string;
    thumbnailUrl?: string;
    mediaType: string;
  };
  onSuccess?: () => void;
}

export function EditArtworkDialog({ open, onOpenChange, artwork, onSuccess }: EditArtworkDialogProps) {
  const { toast } = useToast();
  const [title, setTitle] = useState(artwork.title);
  const [description, setDescription] = useState(artwork.description || "");
  const [imageUrl, setImageUrl] = useState(artwork.imageUrl);
  const [thumbnailUrl, setThumbnailUrl] = useState(artwork.thumbnailUrl || "");
  const [mediaType, setMediaType] = useState<"image" | "video">(
    (artwork.mediaType === "video" ? "video" : "image")
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Reset form when artwork changes
  useEffect(() => {
    setTitle(artwork.title);
    setDescription(artwork.description || "");
    setImageUrl(artwork.imageUrl);
    setThumbnailUrl(artwork.thumbnailUrl || "");
    setMediaType(artwork.mediaType === "video" ? "video" : "image");
  }, [artwork]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let url = e.target.value.trim();
    
    if (url.includes('<iframe') || url.includes('<div')) {
      const srcMatch = url.match(/src=["']([^"']+)["']/);
      if (srcMatch && srcMatch[1]) {
        url = srcMatch[1];
        toast({ 
          description: "Extracted video URL from embed code",
          duration: 2000,
        });
      }
    }
    
    if (mediaType !== "video") {
      setImageUrl(url);
      return;
    }

    let videoId = null;
    
    if (url.includes('youtube.com/watch?v=')) {
      const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
      if (watchMatch && watchMatch[1]) {
        videoId = watchMatch[1];
      }
    } else if (url.includes('youtu.be/')) {
      const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
      if (shortMatch && shortMatch[1]) {
        videoId = shortMatch[1];
      }
    } else if (url.includes('youtube.com/embed/')) {
      const embedMatch = url.match(/\/embed\/([a-zA-Z0-9_-]+)/);
      if (embedMatch && embedMatch[1]) {
        videoId = embedMatch[1];
      }
    }
    
    if (videoId) {
      url = `https://www.youtube.com/embed/${videoId}`;
      toast({ 
        description: "Converted to YouTube embed URL",
        duration: 2000,
      });
    }
    
    setImageUrl(url);
  };

  const handleFileUpload = async (file: File, isThumb: boolean = false) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const token = localStorage.getItem('cara_token');
    
    if (!token) {
      toast({ 
        title: "Error", 
        description: "You must be logged in to upload files", 
        variant: "destructive" 
      });
      return;
    }
    
    setIsUploading(true);
    
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        
        if (isThumb) {
          setThumbnailUrl(data.url);
        } else {
          setImageUrl(data.url);
        }
        toast({ 
          description: `${isThumb ? 'Thumbnail' : 'File'} uploaded successfully` 
        });
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
        
        toast({ 
          title: "Upload Error", 
          description: errorData.error || `Failed to upload file (${response.status})`, 
          variant: "destructive" 
        });
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast({ 
        title: "Network Error", 
        description: "Failed to upload file. Please check your connection.", 
        variant: "destructive" 
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!imageUrl) {
      toast({
        title: "Error",
        description: "Please provide a photo URL",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      console.log('Updating artwork:', artwork.id, {
        title,
        description,
        imageUrl,
        thumbnailUrl: mediaType === "video" ? thumbnailUrl : null,
        mediaType,
      });

      const response = await fetchWithAuth(`/api/artworks/${artwork.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          imageUrl,
          thumbnailUrl: mediaType === "video" ? thumbnailUrl : null,
          mediaType,
        }),
      });

      console.log('Update response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Update successful:', data);
        
        toast({ 
          title: "Success", 
          description: "Post updated successfully!" 
        });
        
        onOpenChange(false);
        
        if (onSuccess) {
          onSuccess();
        } else {
          // Reload page to show updated artwork
          window.location.reload();
        }
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Update failed' }));
        console.error('Update failed:', errorData);
        toast({ 
          title: "Error", 
          description: errorData.error || "Failed to update post", 
          variant: "destructive" 
        });
      }
    } catch (error) {
      console.error('Submit error:', error);
      toast({ 
        title: "Error", 
        description: "Failed to update post", 
        variant: "destructive" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Post</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-zinc-800 border-zinc-700 text-white"
              placeholder="Enter post title"
            />
          </div>

          <div>
            <Label htmlFor="mediaType">Media Type</Label>
            <Select value={mediaType} onValueChange={(value: "image" | "video") => setMediaType(value)}>
              <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-800 border-zinc-700 text-white">
                <SelectItem value="image">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Photos
                  </div>
                </SelectItem>
                <SelectItem value="video">
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4" />
                    Video
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="imageUrl">{mediaType === "video" ? "Video URL" : "Photo URL"}</Label>
            {mediaType === "video" ? (
              <Textarea
                id="imageUrl"
                name="imageUrl"
                className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm"
                placeholder="Enter video URL or paste embed code"
                onChange={handleImageChange}
                value={imageUrl}
                rows={3}
              />
            ) : (
                <Input
                id="imageUrl"
                name="imageUrl"
                type="text"
                className="bg-zinc-800 border-zinc-700 text-white"
                  placeholder="Enter photo URL"
                onChange={handleImageChange}
                value={imageUrl}
              />
            )}
          </div>

          <div>
            <Label htmlFor="imageFile">Upload New File</Label>
            <div className="space-y-2">
              <Label htmlFor="imageFile" className="cursor-pointer block">
                <div className={`px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-md text-sm text-white transition-colors text-center ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  {isUploading ? '⏳ Uploading...' : '📁 Choose file to upload'}
                </div>
                <Input
                  id="imageFile"
                  type="file"
                  accept={mediaType === "image" ? "image/*" : "video/*"}
                  className="hidden"
                  disabled={isUploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file, false);
                  }}
                />
              </Label>
            </div>
            {imageUrl && mediaType === "image" && (
              <div className="mt-2">
                <img src={imageUrl} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
              </div>
            )}
            {imageUrl && mediaType === "video" && (
              <div className="mt-2">
                <iframe
                  src={imageUrl}
                  className="w-full h-48 rounded-lg"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          {mediaType === "video" && (
            <>
              <div>
                <Label htmlFor="thumbnailUrl">Thumbnail URL (Optional)</Label>
                <Input
                  id="thumbnailUrl"
                  name="thumbnailUrl"
                  type="url"
                  className="bg-zinc-800 border-zinc-700 text-white"
                  placeholder="Enter thumbnail URL"
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  value={thumbnailUrl}
                />
              </div>

              <div>
                <Label htmlFor="thumbnailFile">Upload Thumbnail</Label>
                <div className="space-y-2">
                  <Label htmlFor="thumbnailFile" className="cursor-pointer block">
                    <div className={`px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-md text-sm text-white transition-colors text-center ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      {isUploading ? '⏳ Uploading...' : '📁 Choose thumbnail to upload'}
                    </div>
                    <Input
                      id="thumbnailFile"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={isUploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file, true);
                      }}
                    />
                  </Label>
                </div>
                {thumbnailUrl && (
                  <div className="mt-2">
                    <img src={thumbnailUrl} alt="Thumbnail Preview" className="w-full h-48 object-cover rounded-lg" />
                  </div>
                )}
              </div>
            </>
          )}

          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-zinc-800 border-zinc-700 text-white"
              placeholder="Enter post description"
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)} 
              className="border-zinc-700"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700"
              disabled={isSubmitting || isUploading}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
