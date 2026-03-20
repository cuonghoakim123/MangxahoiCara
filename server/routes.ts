import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { register, login, logout, getCurrentUser, requireAuth, requireAdmin, optionalAuth } from "./auth";
import {
  getDashboardStats,
  getAllUsers,
  getAllArtworks,
  createArtwork,
  updateArtwork,
  deleteArtwork,
  updateUser,
  deleteUser,
  getAllBlogPosts,
  getAllJobs,
  getRecentActivity,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  createJobListing,
  updateJobListing,
  deleteJobListing,
} from "./api/admin";
import {
  getArtworks,
  likeArtwork,
  unlikeArtwork,
  incrementViews,
  getComments,
  addComment,
  repostArtwork,
  unrepostArtwork,
  saveArtwork,
  unsaveArtwork,
  getSavedArtworks,
  checkSaved,
  updateArtwork as updateArtworkPublic,
  deleteArtwork as deleteArtworkPublic,
} from "./api/artworks";
import { getUserProfile, updateUserProfile } from "./api/users";
import { followUser, unfollowUser } from "./api/users";
import { uploadMiddleware, handleUpload } from "./api/upload";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/register", register);
  app.post("/api/auth/login", login);
  app.post("/api/auth/logout", logout);
  app.get("/api/auth/user", getCurrentUser);

  // Upload route (protected)
  app.post("/api/upload", requireAuth, uploadMiddleware, handleUpload);

  // Admin routes (protected with admin role check)
  app.get("/api/admin/stats", requireAdmin, getDashboardStats);
  app.get("/api/admin/users", requireAdmin, getAllUsers);
  app.get("/api/admin/artworks", requireAdmin, getAllArtworks);
  app.post("/api/admin/artworks", requireAdmin, createArtwork);
  app.put("/api/admin/artworks/:id", requireAdmin, updateArtwork);
  app.delete("/api/admin/artworks/:id", requireAdmin, deleteArtwork);
  app.put("/api/admin/users/:id", requireAdmin, updateUser);
  app.delete("/api/admin/users/:id", requireAdmin, deleteUser);
  app.get("/api/admin/blog-posts", requireAdmin, getAllBlogPosts);
  app.post("/api/admin/blog-posts", requireAdmin, createBlogPost);
  app.put("/api/admin/blog-posts/:id", requireAdmin, updateBlogPost);
  app.delete("/api/admin/blog-posts/:id", requireAdmin, deleteBlogPost);
  app.get("/api/admin/jobs", requireAdmin, getAllJobs);
  app.post("/api/admin/jobs", requireAdmin, createJobListing);
  app.put("/api/admin/jobs/:id", requireAdmin, updateJobListing);
  app.delete("/api/admin/jobs/:id", requireAdmin, deleteJobListing);
  app.get("/api/admin/activity", requireAdmin, getRecentActivity);

  // Events
  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  // Artworks (public)
  app.get("/api/artworks", optionalAuth, getArtworks);
  
  // Create artwork (any authenticated user)
  app.post("/api/artworks", requireAuth, createArtwork);
  
  // Update artwork (owner or admin) - must be before other :id routes
  app.put("/api/artworks/:id", requireAuth, updateArtworkPublic);
  app.delete("/api/artworks/:id", requireAuth, deleteArtworkPublic);
  
  app.post("/api/artworks/:id/like", requireAuth, likeArtwork);
  app.post("/api/artworks/:id/unlike", requireAuth, unlikeArtwork);
  app.post("/api/artworks/:id/view", incrementViews);
  
  // Comments
  app.get("/api/artworks/:id/comments", getComments);
  app.post("/api/artworks/:id/comments", addComment);
  
  // Reposts
  app.post("/api/artworks/:id/repost", repostArtwork);
  app.post("/api/artworks/:id/unrepost", unrepostArtwork);
  
  // Saved posts (put specific routes before parameterized routes)
  app.get("/api/artworks/saved/all", getSavedArtworks);
  app.post("/api/artworks/:id/save", saveArtwork);
  app.post("/api/artworks/:id/unsave", unsaveArtwork);
  app.get("/api/artworks/:id/saved", checkSaved);

  // User profile
  app.get("/api/users/:username", getUserProfile);
  app.put("/api/users/:username/update", requireAuth, updateUserProfile);
  app.post("/api/users/:username/follow", followUser);
  app.post("/api/users/:username/unfollow", unfollowUser);

  return httpServer;
}

