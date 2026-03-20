import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Header } from "@/components/header";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { VideoPlayer } from "@/components/video-player";
import { ArrowLeft, Loader2, Heart, MessageCircle, Share2, Send, MoreVertical, Trash2, Edit } from "lucide-react";
import { useLocalAuth } from "@/lib/local-auth-context";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { fetchWithAuth } from "@/lib/api-utils";
import { EditArtworkDialog } from "@/components/edit-artwork-dialog";

interface Comment {
  id: string;
  username: string;
  content: string;
  createdAt: string;
  avatarUrl?: string | null;
}

export default function PostDetailPage() {
  // Try to match any of the three route patterns
  const [, paramsPost] = useRoute("/post/:id");
  const [, paramsPhotos] = useRoute("/:username/photos/:id");
  const [, paramsVideos] = useRoute("/:username/videos/:id");
  
  // Get the ID from whichever route matched
  const params = paramsPost || paramsPhotos || paramsVideos;
  
  const [, setLocation] = useLocation();
  const { user } = useLocalAuth();
  const { toast } = useToast();
  
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  useEffect(() => {
    const defaultTitle = "Cara Premium";
    const safeTitle = String(post?.title || "").trim();
    const safeAuthor = String(post?.author?.name || post?.artist || "").trim();

    if (safeTitle && safeAuthor) {
      document.title = `${safeTitle} - ${safeAuthor} | Cara Premium`;
    } else if (safeTitle) {
      document.title = `${safeTitle} | Cara Premium`;
    } else {
      document.title = defaultTitle;
    }

    return () => {
      document.title = defaultTitle;
    };
  }, [post]);

  useEffect(() => {
    if (params?.id) {
      fetchPost(params.id);
      fetchComments(params.id);
      // Increment view count when post is opened
      incrementView(params.id);
    }
  }, [params?.id, user]);

  const incrementView = async (id: string) => {
    // Only increment view once per session
    const viewedKey = `viewed_${id}`;
    const hasViewed = sessionStorage.getItem(viewedKey);
    
    if (!hasViewed) {
      try {
        await fetch(`/api/artworks/${id}/view`, {
          method: 'POST',
          credentials: 'include',
        });
        sessionStorage.setItem(viewedKey, 'true');
      } catch (error) {
        console.error('Error incrementing view:', error);
      }
    }
  };

  const fetchPost = async (id: string) => {
    try {
      const response = await fetchWithAuth('/api/artworks', {
        headers: {
          'Accept': 'application/json',
        },
      });
      
      if (response.ok) {
        const artworks = await response.json();
        
        const artwork = artworks.find((a: any) => String(a.id) === String(id));
        
        if (artwork) {
          const artistName = artwork.artistDisplayName || artwork.artist;
          const artistUsername = artwork.artist.toLowerCase().replace(/\s+/g, '');
          const artistAvatar = artwork.artistAvatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(artistName)}&background=random`;
          
          setPost({
            ...artwork,
            author: {
              name: artistName,
              username: artistUsername,
              avatar: artistAvatar,
            },
            isLiked: artwork.isLiked || false,
          });

          // Check follow status if user is logged in
          if (user && user.username !== artistUsername) {
            checkFollowStatus(artistUsername);
          }
        }
      }
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkFollowStatus = async (username: string) => {
    try {
      const response = await fetch(`/api/users/${username}`, {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setIsFollowing(data.isFollowing || false);
      }
    } catch (error) {
      console.error('Error checking follow status:', error);
      setIsFollowing(false);
    }
  };

  const fetchComments = async (id: string) => {
    try {
      const response = await fetch(`/api/artworks/${id}/comments`);
      if (response.ok) {
        const data = await response.json();
        setComments(data);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleLike = async () => {
    if (!post) return;
    
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to like posts",
        variant: "destructive",
      });
      return;
    }
    
    const newIsLiked = !post.isLiked;
    const newLikes = newIsLiked ? post.likes + 1 : post.likes - 1;

    setPost({ ...post, isLiked: newIsLiked, likes: newLikes });

    try {
      const token = localStorage.getItem('cara_token');
      const endpoint = newIsLiked ? `/api/artworks/${post.id}/like` : `/api/artworks/${post.id}/unlike`;
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to update like status');
      }

      await fetchPost(String(post.id));
    } catch (error) {
      console.error('Error liking post:', error);
      setPost({ ...post, isLiked: !newIsLiked, likes: post.likes });
      toast({
        title: "Error",
        description: "Failed to update like status",
        variant: "destructive",
      });
    }
  };

  const handleFollow = async () => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to follow users",
        variant: "destructive",
      });
      return;
    }

    if (!post) return;

    setFollowLoading(true);
    try {
      const endpoint = isFollowing 
        ? `/api/users/${post.author.username}/unfollow` 
        : `/api/users/${post.author.username}/follow`;
      
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
      });

      if (response.ok) {
        setIsFollowing(!isFollowing);
        toast({
          description: isFollowing ? "Unfollowed" : "Following",
        });
      } else {
        const data = await response.json();
        // If already following/unfollowing, just update the state
        if (data.error === "Already following") {
          setIsFollowing(true);
        } else if (data.error === "Not following") {
          setIsFollowing(false);
        } else {
          toast({
            title: "Error",
            description: data.error || "Failed to update follow status",
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      console.error('Error following user:', error);
      toast({
        title: "Error",
        description: "Failed to update follow status",
        variant: "destructive",
      });
    } finally {
      setFollowLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !user) {
      toast({ 
        title: "Login required", 
        description: "Please login to comment",
        variant: "destructive" 
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/artworks/${params?.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content: newComment }),
      });

      if (response.ok) {
        const data = await response.json();
        setComments([data.comment, ...comments]);
        setNewComment("");
        setPost({ ...post, commentsCount: data.commentsCount });
        toast({ description: "Comment added successfully" });
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({ 
        title: "Error", 
        description: "Failed to add comment",
        variant: "destructive" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({ description: "Link copied to clipboard" });
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    setLocation('/explore');
  };

  const getTimeAgo = (date: string) => {
    const postDate = new Date(date);
    return postDate.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const isDirectVideoUrl = (url?: string) => {
    if (!url) return false;
    return /\.(mp4|webm|ogg|mov)(\?|$)/i.test(url);
  };

  const handleDeletePost = async () => {
    if (!post) return;
    
    setIsDeleting(true);
    try {
      const response = await fetchWithAuth(`/api/artworks/${post.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Post deleted successfully",
        });
        setLocation('/explore');
      } else {
        const errorData = await response.json().catch(() => ({ error: "Failed to delete post" }));
        toast({
          title: "Error",
          description: errorData.error || "Failed to delete post",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  // Check if current user can edit/delete this post (owner or admin)
  const canEditPost = user && post && (
    user.username.toLowerCase() === post.artist.toLowerCase() || 
    user.role === 'admin'
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-3.5rem)]">
          <Loader2 className="w-8 h-8 animate-spin text-white" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex flex-col items-center justify-center h-[calc(100vh-3.5rem)] text-white">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Button onClick={() => setLocation('/explore')} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Explore
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-5">
        {/* Back Button */}
        <Button 
          onClick={handleBack} 
          variant="ghost" 
          className="text-zinc-400 hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {/* Title and Time */}
        <div className="mb-5 flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">{post.title}</h1>
            {post.createdAt && (
              <p className="text-zinc-500 text-sm">
                {getTimeAgo(post.createdAt)}
              </p>
            )}
          </div>
          
          {/* 3-dot menu for edit/delete */}
          {canEditPost && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                >
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-800" align="end">
                <DropdownMenuItem
                  className="text-blue-400 hover:text-blue-300 hover:bg-blue-950/50 focus:bg-blue-950/50 focus:text-blue-300 cursor-pointer"
                  onClick={() => setShowEditDialog(true)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Post
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-400 hover:text-red-300 hover:bg-red-950/50 focus:bg-red-950/50 focus:text-red-300 cursor-pointer"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Main Content - 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
          {/* Left Column - Image/Video and Description */}
          <div className="space-y-6">

            {/* Image/Video */}
            <div className="w-full rounded-xl overflow-hidden bg-zinc-900 ring-1 ring-zinc-800">
              {post.mediaType === 'video' ? (
                isDirectVideoUrl(post.imageUrl) ? (
                  <div className="max-h-[75vh] bg-black flex items-center justify-center">
                    <video
                      src={post.imageUrl}
                      controls
                      playsInline
                      className="max-h-[75vh] w-auto h-auto object-contain"
                    />
                  </div>
                ) : (
                  <div className="max-h-[75vh] overflow-hidden">
                    <VideoPlayer
                      videoUrl={post.imageUrl}
                      thumbnailUrl={post.thumbnailUrl}
                      title={post.title}
                      className="w-full h-[75vh]"
                      thumbnailFit="contain"
                    />
                  </div>
                )
              ) : post.mediaType === 'audio' || post.mediaType === 'podcast' ? (
                <div className="w-full p-5 md:p-6">
                  <audio src={post.imageUrl} controls className="w-full" />
                </div>
              ) : (
                <div className="max-h-[75vh] bg-black flex items-center justify-center">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="max-h-[75vh] w-auto h-auto object-contain"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons - Like, Comment, Share */}
            <div className="flex items-center gap-6 py-3.5 border-y border-zinc-800">
              <button 
                onClick={handleLike}
                className={`flex items-center gap-2 transition-colors min-w-[4rem] ${
                  post.isLiked 
                    ? 'text-red-500 hover:text-red-400' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Heart className={`w-6 h-6 ${post.isLiked ? 'fill-red-500' : ''}`} />
                <span className="text-sm font-medium tabular-nums">{post.likes || 0}</span>
              </button>

              <button 
                onClick={() => setShowComments(!showComments)}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors min-w-[4rem]"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="text-sm font-medium tabular-nums">{post.commentsCount || 0}</span>
              </button>

              <button 
                onClick={handleShare}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
              >
                <Share2 className="w-6 h-6" />
                <span className="text-sm font-medium">Share</span>
              </button>

              {/* Views Count */}
              <div className="ml-auto flex items-center gap-2 text-zinc-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span className="text-sm font-medium">{post.views || 0} views</span>
              </div>
            </div>

            {/* Comments Section */}
            {showComments && (
              <div className="space-y-4">
                {/* Add Comment */}
                {user ? (
                  <div className="flex gap-3">
                    <Avatar className="w-10 h-10 ring-2 ring-zinc-800">
                      <AvatarImage 
                        src={user.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.username)}&background=random`} 
                        alt={user.displayName || user.username} 
                      />
                      <AvatarFallback className="bg-zinc-800 text-white">
                        {(user.displayName || user.username)[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <Textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 resize-none"
                        rows={3}
                      />
                      <div className="flex justify-end">
                        <Button
                          onClick={handleSubmitComment}
                          disabled={!newComment.trim() || isSubmitting}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          {isSubmitting ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />
                              Post
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 border border-zinc-800 rounded-lg">
                    <p className="text-zinc-400 mb-2">Please login to comment</p>
                    <Button 
                      onClick={() => setLocation('/login')}
                      variant="outline"
                      className="border-zinc-700 text-white hover:bg-zinc-800"
                    >
                      Login
                    </Button>
                  </div>
                )}

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.length > 0 ? (
                    comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3 p-4 bg-zinc-900 rounded-lg border border-zinc-800">
                        <Avatar className="w-10 h-10 ring-2 ring-zinc-800">
                          <AvatarImage 
                            src={comment.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.username)}&background=random`} 
                            alt={comment.username} 
                          />
                          <AvatarFallback className="bg-zinc-800 text-white">
                            {comment.username[0].toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span 
                              className="font-semibold text-white hover:underline cursor-pointer"
                              onClick={() => setLocation(`/profile/${comment.username}`)}
                            >
                              {comment.username}
                            </span>
                            <span className="text-zinc-500 text-sm">
                              {getTimeAgo(comment.createdAt)}
                            </span>
                          </div>
                          <p className="text-zinc-300 whitespace-pre-line">{comment.content}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-zinc-500">
                      No comments yet. Be the first to comment!
                    </div>
                  )}
                </div>
              </div>
            )}


            {/* Description - without title */}
            {post.description && (
              <div className="mt-6">
                <p className="text-zinc-400 whitespace-pre-line leading-relaxed">
                  {post.description}
                </p>
              </div>
            )}
          </div>

          {/* Right Column - Author Info */}
          <div className="h-fit">
            <div className="flex flex-col items-center text-center space-y-4 p-5 border border-zinc-800 rounded-xl bg-zinc-900">
              {/* Avatar */}
              <Avatar 
                className="w-28 h-28 ring-2 ring-zinc-800 cursor-pointer hover:ring-zinc-700 transition-all"
                onClick={() => setLocation(`/profile/${post.author.username}`)}
              >
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback className="bg-zinc-800 text-white text-3xl font-bold">
                  {post.author.name[0]}
                </AvatarFallback>
              </Avatar>

              {/* Author Name */}
              <div>
                <h2 
                  className="text-xl font-bold text-white cursor-pointer"
                  onClick={() => setLocation(`/profile/${post.author.username}`)}
                >
                  {post.author.name}
                </h2>
                <p 
                  className="text-zinc-400 text-sm hover:text-white cursor-pointer transition-colors"
                  onClick={() => setLocation(`/profile/${post.author.username}`)}
                >
                  @{post.author.username}
                </p>
              </div>

              {/* Follow Button (if not own profile) */}
              {user && user.username !== post.author.username && (
                <Button 
                  className={`w-full font-semibold ${
                    isFollowing 
                      ? "bg-zinc-800 hover:bg-zinc-700 text-white" 
                      : "bg-white hover:bg-zinc-200 text-black"
                  }`}
                  onClick={handleFollow}
                  disabled={followLoading}
                >
                  {followLoading ? "..." : isFollowing ? "Following" : "Follow"}
                </Button>
              )}

              {/* View Profile Button */}
              <Button 
                variant="outline"
                className="w-full border-2 border-zinc-700 text-white hover:bg-zinc-800"
                onClick={() => setLocation(`/profile/${post.author.username}`)}
              >
                View Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      {post && (
        <EditArtworkDialog
          open={showEditDialog}
          onOpenChange={setShowEditDialog}
          artwork={{
            id: post.id,
            title: post.title,
            description: post.description || "",
            imageUrl: post.imageUrl,
            thumbnailUrl: post.thumbnailUrl || "",
            mediaType: post.mediaType || "image",
          }}
          onSuccess={() => {
            // Fetch updated post data instead of full reload
            fetchPost(post.id);
            toast({
              description: "Post updated successfully",
            });
          }}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Post</AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Are you sure you want to delete this post? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeletePost}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
