import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Image as ImageIcon, Video, Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocalAuth } from "@/lib/local-auth-context";
import { fetchWithAuth } from "@/lib/api-utils";

interface UploadArtworkDialogProps {
  className?: string;
}

export function UploadArtworkDialog({ className }: UploadArtworkDialogProps) {
  const { user } = useLocalAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [thumbnailPreview, setThumbnailPreview] = useState<string>("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [useCustomDateTime, setUseCustomDateTime] = useState(false);
  const [customDate, setCustomDate] = useState("");
  const [customTime, setCustomTime] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let url = e.target.value.trim();
    
    // Extract URL from iframe embed code if pasted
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
      setImagePreview(url);
      return;
    }

    // Convert YouTube URLs to embed format for better compatibility
    let videoId = null;
    
    // Extract video ID from various YouTube URL formats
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
    
    // Convert to clean embed URL if video ID was found
    if (videoId) {
      url = `https://www.youtube.com/embed/${videoId}`;
      toast({ 
        description: "Converted to YouTube embed URL",
        duration: 2000,
      });
    }
    
    setImagePreview(url);
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let url = e.target.value.trim();
    
    if (url.includes('<iframe')) {
      const srcMatch = url.match(/src=["']([^"']+)["']/);
      if (srcMatch && srcMatch[1]) {
        url = srcMatch[1];
        toast({ 
          description: "Extracted URL from embed code",
          duration: 2000,
        });
      }
    }
    
    setThumbnailPreview(url);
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
          setThumbnailPreview(data.url);
        } else {
          setImagePreview(data.url);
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
    
    if (!imagePreview) {
      toast({
        title: "Error",
        description: "Please provide a photo URL or upload a file",
        variant: "destructive"
      });
      return;
    }

    if (!user || !user.username) {
      toast({ 
        title: "Error", 
        description: "Please login to upload post", 
        variant: "destructive" 
      });
      return;
    }

    if (useCustomDateTime && (!customDate || !customTime)) {
      toast({
        title: "Error",
        description: "Please select both date and time",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData(e.currentTarget);
    const customCreatedAt =
      useCustomDateTime && customDate && customTime
        ? `${customDate}T${customTime}:00`
        : null;
    
    setIsSubmitting(true);
    
    try {
      console.log('Submitting artwork:', {
        title: formData.get("title"),
        artist: user.username,
        description: formData.get("description"),
        imageUrl: imagePreview,
        thumbnailUrl: mediaType === "video" ? thumbnailPreview : null,
        mediaType,
        customCreatedAt,
      });

      const response = await fetchWithAuth('/api/artworks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.get("title") as string,
          artist: user.username,
          description: formData.get("description") as string,
          imageUrl: imagePreview,
          thumbnailUrl: mediaType === "video" ? thumbnailPreview : null,
          mediaType,
          status: "published",
          customCreatedAt,
        }),
      });

      console.log('Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Upload successful:', data);

        const returnedId = String(data?.id || "");
        if (!/^\d{10}$/.test(returnedId)) {
          toast({
            title: "Warning",
            description: "Post created but ID is not in 10-digit format. Please refresh and try again.",
            variant: "destructive",
          });
        }
        
        toast({ 
          title: "Success", 
          description: returnedId ? `Post uploaded successfully! ID: ${returnedId}` : "Post uploaded successfully!"
        });
        
        // Reset form
        setOpen(false);
        setImagePreview("");
        setThumbnailPreview("");
        setMediaType("image");
        setUseCustomDateTime(false);
        setCustomDate("");
        setCustomTime("");
        
        // Reload page immediately to show new artwork
        window.location.reload();
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
        console.error('Upload failed:', errorData);
        
        toast({ 
          title: "Error", 
          description: errorData.details || errorData.error || "Failed to upload post", 
          variant: "destructive" 
        });
      }
    } catch (error) {
      console.error('Submit error:', error);
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Failed to upload post", 
        variant: "destructive" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`border-zinc-600 text-white hover:bg-zinc-800 hover:border-zinc-500 gap-1.5 transition-colors ${className || 'hidden sm:flex'}`}
        >
          <Upload className="h-4 w-4" />
          <span className={className ? '' : 'hidden md:inline'}>Upload</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload Post</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              required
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
                value={imagePreview}
                disabled={!!imagePreview}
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
                value={imagePreview}
                disabled={!!imagePreview}
              />
            )}
            {imagePreview && (
              <p className="text-xs text-zinc-500 mt-1">
                File loaded. Clear to change.
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="imageFile">Upload File</Label>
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
              {imagePreview && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setImagePreview("")}
                  className="w-full border-zinc-700 text-zinc-400 hover:text-white"
                >
                  Clear
                </Button>
              )}
            </div>
            {imagePreview && mediaType === "image" && (
              <div className="mt-2">
                <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
              </div>
            )}
            {imagePreview && mediaType === "video" && (
              <div className="mt-2">
                <iframe
                  src={imagePreview}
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
                  onChange={handleThumbnailChange}
                  value={thumbnailPreview}
                  disabled={!!thumbnailPreview}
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
                  {thumbnailPreview && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setThumbnailPreview("")}
                      className="w-full border-zinc-700 text-zinc-400 hover:text-white"
                    >
                      Clear
                    </Button>
                  )}
                </div>
                {thumbnailPreview && (
                  <div className="mt-2">
                    <img src={thumbnailPreview} alt="Thumbnail Preview" className="w-full h-48 object-cover rounded-lg" />
                  </div>
                )}
              </div>
            </>
          )}

          <div className="space-y-3 rounded-lg border border-zinc-700 bg-zinc-800/40 p-4">
            <div className="flex items-center gap-2">
              <Checkbox
                id="customDateTime"
                checked={useCustomDateTime}
                onCheckedChange={(checked) => setUseCustomDateTime(Boolean(checked))}
              />
              <Label htmlFor="customDateTime" className="flex items-center gap-2 cursor-pointer">
                <Calendar className="w-4 h-4" />
                Custom Date & Time
              </Label>
            </div>

            {useCustomDateTime && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="customDate">Date</Label>
                  <Input
                    id="customDate"
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="bg-zinc-800 border-zinc-700 text-white"
                    max="9999-12-31"
                  />
                </div>
                <div>
                  <Label htmlFor="customTime" className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Time
                  </Label>
                  <Input
                    id="customTime"
                    type="time"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              name="description"
              className="bg-zinc-800 border-zinc-700 text-white"
              placeholder="Enter post description"
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)} 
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
              {isSubmitting ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
