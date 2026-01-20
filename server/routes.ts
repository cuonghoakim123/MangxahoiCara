import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.get("/api/artworks", async (req, res) => {
    try {
      const tab = (req.query.tab as string) || "discover";
      const artworks = await storage.getArtworks(tab);
      res.json(artworks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch artworks" });
    }
  });

  app.post("/api/artworks/:id/like", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.likeArtwork(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to like artwork" });
    }
  });

  return httpServer;
}
