import { useState, useEffect } from "react";
import { useLocalAuth } from "@/lib/local-auth-context";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Edit, Trash2, Eye, Image as ImageIcon, Video, Music, Calendar, Clock } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useAdminArtworks } from "@/hooks/use-admin-data";

interface Artwork {
  id: string;
  title: string;
  artist: string;
  description: string | null;
  imageUrl: string;
  thumbnailUrl?: string | null;
  mediaType?: string;
  status?: string;
  scheduledAt?: string | null;
  likes: number;
  views: number;
  createdAt: Date | string;
}

export default function AdminArtworks() {
  const { user, loading: authLoading } = useLocalAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [thumbnailPreview, setThumbnailPreview] = useState<string>("");
  const [mediaType, setMediaType] = useState<"image" | "video" | "audio" | "podcast">("image");
  const [postStatus, setPostStatus] = useState<"published" | "draft" | "scheduled" | "custom">("published");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const { artworks, loading: artworksLoading, createArtwork, updateArtwork, deleteArtwork: deleteArtworkApi } = useAdminArtworks();

  // Debug: log when artworks change
  useEffect(() => {
    console.log('Artworks updated:', artworks.length, 'items');
    console.log('Video artworks:', artworks.filter(a => a.mediaType === 'video').length);
  }, [artworks]);

  const isVideoType = (type?: string) => type === "video";
  const isAudioType = (type?: string) => type === "audio" || type === "podcast";

  const getVideoEmbedUrl = (url: string) => {
    if (!url) return null;
    
    // YouTube - watch URL
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    } 
    // YouTube - short URL
    else if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
    // YouTube - already embed URL
    else if (url.includes('youtube.com/embed/')) {
      return url;
    }
    // Vimeo
    else if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0]?.split('/').pop();
      return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
    }
    // Bunny CDN / mediadelivery.net or other embed URLs
    else if (url.includes('/embed/') || url.includes('iframe') || url.includes('player.')) {
      return url;
    }
    // Direct video file (mp4, webm, etc.)
    else if (url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)) {
      return null; // Will use <video> tag instead
    }
    
    // Unknown format - try as direct URL
    return null;
  };

  const renderMedia = (artwork: Artwork, className: string = "w-full h-full object-cover") => {
    if (isVideoType(artwork.mediaType)) {
      // Show thumbnail if available, otherwise show video
      if (artwork.thumbnailUrl) {
        return (
          <div className="relative w-full h-full">
            <img src={artwork.thumbnailUrl} alt={artwork.title} className={`${className} group-hover:scale-105 transition-transform duration-300`} />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                <Video className="w-8 h-8 text-black" />
              </div>
            </div>
          </div>
        );
      }
      
      const embedUrl = getVideoEmbedUrl(artwork.imageUrl);
      if (embedUrl) {
        return (
          <iframe
            src={embedUrl}
            className={className}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      } else {
        return <video src={artwork.imageUrl} controls className={className} />;
      }
    } else if (isAudioType(artwork.mediaType)) {
      return (
        <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center p-4 gap-3">
          <Music className="w-10 h-10 text-zinc-400" />
          <audio src={artwork.imageUrl} controls className="w-full" />
        </div>
      );
    } else {
      return <img src={artwork.imageUrl} alt={artwork.title} className={`${className} group-hover:scale-105 transition-transform duration-300`} />;
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/login");
    } else if (!authLoading && user && user.role !== 'admin') {
      setLocation("/explore");
    }
  }, [authLoading, user, setLocation]);

  if (authLoading || artworksLoading) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-3.5rem)]">
          <div className="text-white">Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const filteredArtworks = artworks.filter(artwork =>
    // Show both images and videos
    (artwork.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    artwork.artist?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  console.log('Total artworks:', artworks.length);
  console.log('Filtered artworks:', filteredArtworks.length);
  console.log('Video artworks:', artworks.filter(a => a.mediaType === 'video').length);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let url = e.target.value.trim();
    
    // Extract URL from iframe embed code if pasted
    if (url.includes('<iframe')) {
      const srcMatch = url.match(/src=["']([^"']+)["']/);
      if (srcMatch && srcMatch[1]) {
        url = srcMatch[1];
        toast({
          description: "Extracted media URL from embed code",
          duration: 2000,
        });
      }
    }
    
    if (isVideoType(mediaType)) {
      let videoId = null;

      if (url.includes('youtube.com/watch?v=')) {
        const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
        if (watchMatch && watchMatch[1]) videoId = watchMatch[1];
      } else if (url.includes('youtu.be/')) {
        const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
        if (shortMatch && shortMatch[1]) videoId = shortMatch[1];
      } else if (url.includes('youtube.com/embed/')) {
        const embedMatch = url.match(/\/embed\/([a-zA-Z0-9_-]+)/);
        if (embedMatch && embedMatch[1]) videoId = embedMatch[1];
      }

      if (videoId) {
        url = `https://www.youtube.com/embed/${videoId}`;
      }
    }

    setImagePreview(url);
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let url = e.target.value.trim();
    
    // Extract URL from iframe embed code if pasted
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
    
    // Get token from localStorage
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
      console.log('Uploading file:', file.name, 'Size:', file.size, 'Type:', file.type);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      console.log('Upload response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Upload successful:', data);
        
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
        console.error('Upload failed:', errorData);
        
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

  const handleAddArtwork = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Validate: phải có URL hoặc đã upload file
    if (!imagePreview) {
      toast({
        title: "Error",
        description: "Please provide a photo URL or upload a file",
        variant: "destructive"
      });
      return;
    }

    // Validate: phải có user và username
    if (!user || !user.username) {
      toast({ 
        title: "Error", 
        description: "Please login again to post", 
        variant: "destructive" 
      });
      return;
    }
    
    let scheduledAt = null;
    let customCreatedAt = null;
    
    if (postStatus === "scheduled" && scheduledDate && scheduledTime) {
      scheduledAt = `${scheduledDate}T${scheduledTime}:00`;
    } else if (postStatus === "custom" && scheduledDate && scheduledTime) {
      // For custom date, use it as createdAt (backdate or future date)
      customCreatedAt = `${scheduledDate}T${scheduledTime}:00`;
    }

    // Debug: log user info
    console.log('=== Creating Artwork (Frontend) ===');
    console.log('User object:', user);
    console.log('Username:', user.username);
    console.log('Artist to send:', user.username);
    console.log('==================================');

    const success = await createArtwork({
      title: formData.get("title") as string,
      artist: user.username, // Sử dụng username từ user đã validate
      description: formData.get("description") as string,
      imageUrl: imagePreview, // Sử dụng imagePreview thay vì formData
      thumbnailUrl: mediaType === "video" ? thumbnailPreview : null,
      mediaType,
      status: postStatus === "custom" ? "published" : postStatus, // Custom posts are published with custom date
      scheduledAt,
      customCreatedAt,
    });
    
    if (success) {
      setIsAddDialogOpen(false);
      setImagePreview("");
      setThumbnailPreview("");
      setPostStatus("published");
      setScheduledDate("");
      setScheduledTime("");
      toast({ title: "Success", description: "Post added successfully" });
      
      // Force reload to ensure new artwork is visible
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } else {
      toast({ title: "Error", description: "Failed to add post", variant: "destructive" });
    }
  };

  const handleEditArtwork = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedArtwork) return;
    const formData = new FormData(e.currentTarget);
    
    // Validate: phải có URL hoặc đã upload file
    if (!imagePreview) {
      toast({
        title: "Error",
        description: "Please provide a photo URL or upload a file",
        variant: "destructive"
      });
      return;
    }
    
    let scheduledAt = null;
    let customCreatedAt = null;
    
    if (postStatus === "scheduled" && scheduledDate && scheduledTime) {
      scheduledAt = `${scheduledDate}T${scheduledTime}:00`;
    } else if (postStatus === "custom" && scheduledDate && scheduledTime) {
      customCreatedAt = `${scheduledDate}T${scheduledTime}:00`;
    }

    const success = await updateArtwork(selectedArtwork.id, {
      title: formData.get("title") as string,
      artist: selectedArtwork.artist, // Giữ nguyên artist cũ khi edit
      description: formData.get("description") as string,
      imageUrl: imagePreview, // Sử dụng imagePreview thay vì formData
      thumbnailUrl: mediaType === "video" ? thumbnailPreview : null,
      mediaType,
      status: postStatus === "custom" ? "published" : postStatus,
      scheduledAt,
      customCreatedAt,
    });
    
    if (success) {
      setIsEditDialogOpen(false);
      setSelectedArtwork(null);
      setImagePreview("");
      setThumbnailPreview("");
      setScheduledDate("");
      setScheduledTime("");
      toast({ title: "Success", description: "Post updated successfully" });
    } else {
      toast({ title: "Error", description: "Failed to update post", variant: "destructive" });
    }
  };

  const handleDeleteArtwork = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    const success = await deleteArtworkApi(id);
    if (success) {
      toast({ title: "Success", description: "Post deleted successfully" });
    } else {
      toast({ title: "Error", description: "Failed to delete post", variant: "destructive" });
    }
  };

  const openEditDialog = (artwork: Artwork) => {
    console.log('Opening edit dialog for:', artwork);
    setSelectedArtwork(artwork);
    setImagePreview(artwork.imageUrl);
    setThumbnailPreview((artwork as any).thumbnailUrl || "");
    setMediaType((artwork.mediaType as "image" | "video" | "audio" | "podcast") || "image");
    setPostStatus((artwork.status as any) || "published");
    if (artwork.scheduledAt) {
      const date = new Date(artwork.scheduledAt);
      setScheduledDate(date.toISOString().split('T')[0]);
      setScheduledTime(date.toTimeString().slice(0, 5));
    } else {
      setScheduledDate("");
      setScheduledTime("");
    }
    setIsEditDialogOpen(true);
    console.log('Edit dialog opened, isEditDialogOpen:', true);
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Published</Badge>;
      case "draft":
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/50">Draft</Badge>;
      case "scheduled":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50">Scheduled</Badge>;
      default:
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Published</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Posts Management</h1>
            <p className="text-zinc-400">Manage your posts, images, videos, and audio</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <Button onClick={() => setIsAddDialogOpen(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Post
            </Button>
            <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Post</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddArtwork} className="space-y-4">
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
                  <Select value={mediaType} onValueChange={(value: "image" | "video" | "audio" | "podcast") => setMediaType(value)}>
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
                      <SelectItem value="audio">
                        <div className="flex items-center gap-2">
                          <Music className="w-4 h-4" />
                          Audio
                        </div>
                      </SelectItem>
                      <SelectItem value="podcast">
                        <div className="flex items-center gap-2">
                          <Music className="w-4 h-4" />
                          Podcast
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="imageUrl">URL</Label>
                  {isVideoType(mediaType) ? (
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
                      placeholder={isAudioType(mediaType) ? "Enter audio/podcast URL" : "Enter photo URL"}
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
                  {isVideoType(mediaType) && !imagePreview && (
                    <p className="text-xs text-zinc-400 mt-1">
                      💡 Tip: Paste YouTube URL, full embed code, or direct video link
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
                        accept={mediaType === "image" ? "image/*" : isVideoType(mediaType) ? "video/*" : "audio/*"}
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
                  {imagePreview && isVideoType(mediaType) && (
                    <div className="mt-2">
                      {getVideoEmbedUrl(imagePreview) ? (
                        <iframe
                          src={getVideoEmbedUrl(imagePreview)!}
                          className="w-full h-48 rounded-lg"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video src={imagePreview} controls className="w-full h-48 rounded-lg" />
                      )}
                    </div>
                  )}
                  {imagePreview && isAudioType(mediaType) && (
                    <div className="mt-2 bg-zinc-900 rounded-lg p-4">
                      <audio src={imagePreview} controls className="w-full" />
                    </div>
                  )}
                </div>

                {isVideoType(mediaType) && (
                  <>
                    <div>
                      <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
                      <Input
                        id="thumbnailUrl"
                        name="thumbnailUrl"
                        type="url"
                        className="bg-zinc-800 border-zinc-700 text-white"
                        placeholder="Enter thumbnail URL (optional)"
                        onChange={handleThumbnailChange}
                        value={thumbnailPreview}
                        disabled={!!thumbnailPreview}
                      />
                      {thumbnailPreview && (
                        <p className="text-xs text-zinc-500 mt-1">
                          Thumbnail loaded. Clear to change.
                        </p>
                      )}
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

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    className="bg-zinc-800 border-zinc-700 text-white"
                    placeholder="Enter post description"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="status">Post Status</Label>
                  <Select value={postStatus} onValueChange={(value: any) => setPostStatus(value)}>
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectItem value="published">Publish Now</SelectItem>
                      <SelectItem value="draft">Save as Draft</SelectItem>
                      <SelectItem value="scheduled">Schedule for Later</SelectItem>
                      <SelectItem value="custom">Custom Date/Time</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-zinc-500 mt-1">
                    {postStatus === "custom" && "Set any date/time (past or future)"}
                    {postStatus === "scheduled" && "Schedule for future posting"}
                  </p>
                </div>

                {(postStatus === "scheduled" || postStatus === "custom") && (
                  <div className="space-y-4 p-4 bg-zinc-800/50 rounded-lg border border-zinc-700">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Calendar className="w-4 h-4" />
                      <span>{postStatus === "custom" ? "Custom Date & Time" : "Schedule Date & Time"}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="scheduledDate" className="text-xs">Date</Label>
                        <Input
                          id="scheduledDate"
                          type="date"
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="scheduledTime" className="text-xs">Time</Label>
                        <Input
                          id="scheduledTime"
                          type="time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 text-white"
                        />
                      </div>
                    </div>
                    {postStatus === "custom" && scheduledDate && (
                      <div className="text-xs text-zinc-400 flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {new Date(`${scheduledDate}T${scheduledTime || "00:00"}`) < new Date() 
                          ? "⏪ This will backdate the post (appear as posted in the past)"
                          : "⏩ This will schedule the post for future"}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-zinc-700">
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                    {postStatus === "scheduled" ? "Schedule" : postStatus === "draft" ? "Save Draft" : "Publish"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-zinc-900 border-zinc-800 text-white"
            />
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((artwork) => (
            <Card key={artwork.id} className="bg-zinc-900 border-zinc-800 overflow-hidden group">
              <div className="relative aspect-square overflow-hidden">
                {renderMedia(artwork, "w-full h-full object-cover")}
                <div className="absolute top-2 right-2">
                  {getStatusBadge(artwork.status)}
                </div>
                {artwork.mediaType === "video" && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-black/50 text-white border-white/20">
                      <Video className="w-3 h-3 mr-1" />
                      Video
                    </Badge>
                  </div>
                )}
                {artwork.mediaType === "audio" && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-black/50 text-white border-white/20">
                      <Music className="w-3 h-3 mr-1" />
                      Audio
                    </Badge>
                  </div>
                )}
                {artwork.mediaType === "podcast" && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-black/50 text-white border-white/20">
                      <Music className="w-3 h-3 mr-1" />
                      Podcast
                    </Badge>
                  </div>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-white text-lg">{artwork.title}</CardTitle>
                <p className="text-zinc-400 text-sm">by {artwork.artist}</p>
                {artwork.scheduledAt && artwork.status === "scheduled" && (
                  <p className="text-blue-400 text-xs flex items-center gap-1 mt-2">
                    <Clock className="w-3 h-3" />
                    {new Date(artwork.scheduledAt).toLocaleString()}
                  </p>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-zinc-400 mb-4">
                  <span>❤️ {artwork.likes} likes</span>
                  <span>👁️ {artwork.views} views</span>
                </div>
                <div className="flex flex-col gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const username = artwork.artist?.toLowerCase().replace(/\s+/g, '') || 'user';
                      const path = artwork.mediaType === 'video' ? 'videos' : 'photos';
                      window.open(`/${username}/${path}/${artwork.id}`, '_blank');
                    }}
                    className="w-full border-blue-700 text-blue-400 hover:bg-blue-950/50"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View on Explore
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        console.log('Edit button clicked for artwork:', artwork.id);
                        openEditDialog(artwork);
                      }}
                      className="flex-1 border-blue-700 text-blue-400 hover:bg-blue-950/50"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteArtwork(artwork.id)}
                      className="flex-1 border-red-900 text-red-400 hover:bg-red-950/50"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-12">
            <ImageIcon className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500 text-lg">No posts found</p>
            <p className="text-zinc-600 text-sm">Create your first post to get started</p>
          </div>
        )}

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Post</DialogTitle>
            </DialogHeader>
            {selectedArtwork && (
              <form onSubmit={handleEditArtwork} className="space-y-4">
                <div>
                  <Label htmlFor="edit-title">Title</Label>
                  <Input
                    id="edit-title"
                    name="title"
                    defaultValue={selectedArtwork.title}
                    required
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="edit-mediaType">Media Type</Label>
                  <Select value={mediaType} onValueChange={(value: "image" | "video" | "audio" | "podcast") => setMediaType(value)}>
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
                      <SelectItem value="audio">
                        <div className="flex items-center gap-2">
                          <Music className="w-4 h-4" />
                          Audio
                        </div>
                      </SelectItem>
                      <SelectItem value="podcast">
                        <div className="flex items-center gap-2">
                          <Music className="w-4 h-4" />
                          Podcast
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="edit-imageUrl">URL</Label>
                  {isVideoType(mediaType) ? (
                    <Textarea
                      id="edit-imageUrl"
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
                      id="edit-imageUrl"
                      name="imageUrl"
                      type="text"
                      className="bg-zinc-800 border-zinc-700 text-white"
                      placeholder={isAudioType(mediaType) ? "Enter audio/podcast URL" : "Enter photo URL"}
                      onChange={handleImageChange}
                      value={imagePreview}
                      disabled={!!imagePreview}
                    />
                  )}
                  {imagePreview && (
                    <p className="text-xs text-zinc-500 mt-1">
                      URL loaded. Clear to change.
                    </p>
                  )}
                  {isVideoType(mediaType) && !imagePreview && (
                    <p className="text-xs text-zinc-400 mt-1">
                      💡 Tip: Paste YouTube URL, full embed code, or direct video link
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="edit-file">Upload File</Label>
                  <div className="space-y-2">
                    <Label htmlFor="edit-file" className="cursor-pointer block">
                      <div className={`px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-md text-sm text-white transition-colors text-center ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        {isUploading ? '⏳ Uploading...' : '📁 Choose file to upload'}
                      </div>
                      <Input
                        id="edit-file"
                        type="file"
                        accept="image/*,video/*"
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
                </div>

                {imagePreview && (
                  <div className="mt-2">
                    {mediaType === "image" ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                    ) : isVideoType(mediaType) ? (
                      getVideoEmbedUrl(imagePreview) ? (
                        <iframe
                          src={getVideoEmbedUrl(imagePreview)!}
                          className="w-full h-48 rounded-lg"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video src={imagePreview} controls className="w-full h-48 rounded-lg" />
                      )
                    ) : (
                      <div className="bg-zinc-900 rounded-lg p-4">
                        <audio src={imagePreview} controls className="w-full" />
                      </div>
                    )}
                  </div>
                )}

                {isVideoType(mediaType) && (
                  <>
                    <div>
                      <Label htmlFor="edit-thumbnailUrl">Thumbnail URL</Label>
                      <Input
                        id="edit-thumbnailUrl"
                        name="thumbnailUrl"
                        type="url"
                        className="bg-zinc-800 border-zinc-700 text-white"
                        placeholder="Enter thumbnail URL (optional)"
                        onChange={handleThumbnailChange}
                        value={thumbnailPreview}
                        disabled={!!thumbnailPreview}
                      />
                      {thumbnailPreview && (
                        <p className="text-xs text-zinc-500 mt-1">
                          Thumbnail loaded. Clear to change.
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="edit-thumbnailFile">Upload Thumbnail</Label>
                      <div className="space-y-2">
                        <Label htmlFor="edit-thumbnailFile" className="cursor-pointer block">
                          <div className={`px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-md text-sm text-white transition-colors text-center ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                            {isUploading ? '⏳ Uploading...' : '📁 Choose thumbnail to upload'}
                          </div>
                          <Input
                            id="edit-thumbnailFile"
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

                <div>
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea
                    id="edit-description"
                    name="description"
                    defaultValue={selectedArtwork.description || ""}
                    className="bg-zinc-800 border-zinc-700 text-white"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="edit-status">Post Status</Label>
                  <Select value={postStatus} onValueChange={(value: any) => setPostStatus(value)}>
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectItem value="published">Publish Now</SelectItem>
                      <SelectItem value="draft">Save as Draft</SelectItem>
                      <SelectItem value="scheduled">Schedule for Later</SelectItem>
                      <SelectItem value="custom">Custom Date/Time</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-zinc-500 mt-1">
                    {postStatus === "custom" && "Set any date/time (past or future)"}
                    {postStatus === "scheduled" && "Schedule for future posting"}
                  </p>
                </div>

                {(postStatus === "scheduled" || postStatus === "custom") && (
                  <div className="space-y-4 p-4 bg-zinc-800/50 rounded-lg border border-zinc-700">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Calendar className="w-4 h-4" />
                      <span>{postStatus === "custom" ? "Custom Date & Time" : "Schedule Date & Time"}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="edit-scheduledDate" className="text-xs">Date</Label>
                        <Input
                          id="edit-scheduledDate"
                          type="date"
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="edit-scheduledTime" className="text-xs">Time</Label>
                        <Input
                          id="edit-scheduledTime"
                          type="time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 text-white"
                        />
                      </div>
                    </div>
                    {postStatus === "custom" && scheduledDate && (
                      <div className="text-xs text-zinc-400 flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {new Date(`${scheduledDate}T${scheduledTime || "00:00"}`) < new Date() 
                          ? "⏪ This will backdate the post (appear as posted in the past)"
                          : "⏩ This will schedule the post for future"}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)} className="border-zinc-700">
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                    Update
                  </Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
