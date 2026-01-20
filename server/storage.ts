import { type User, type InsertUser, type Artist, type Artwork, type Event } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getEvents(): Promise<Event[]>;
  getArtworks(tab: string): Promise<Artwork[]>;
  likeArtwork(id: string): Promise<void>;
}

const mockArtists: Artist[] = [
  {
    id: "1",
    username: "astrono77153462",
    displayName: "Astrono",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 15420,
  },
  {
    id: "2",
    username: "akadoodles",
    displayName: "AkaDoodles",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 8930,
  },
  {
    id: "3",
    username: "gracezhuart",
    displayName: "Grace Zhu",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    verified: false,
    followersCount: 3240,
  },
  {
    id: "4",
    username: "jimbopengo",
    displayName: "Jimbo the Artist Pengo",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 22100,
  },
  {
    id: "5",
    username: "samperin",
    displayName: "Sam Perin",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    verified: false,
    followersCount: 5670,
  },
  {
    id: "6",
    username: "pyuchay",
    displayName: "Pyuchay",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 41200,
  },
  {
    id: "7",
    username: "cacaboom",
    displayName: "Cacaboom",
    avatarUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
    verified: false,
    followersCount: 1890,
  },
  {
    id: "8",
    username: "naiia",
    displayName: "Naiia",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 67800,
  },
  {
    id: "9",
    username: "yuumeiart",
    displayName: "Yuumei Art",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 125000,
  },
  {
    id: "10",
    username: "nathanfowkes",
    displayName: "Nathan Fowkes",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 89400,
  },
  {
    id: "11",
    username: "michaelwhelan",
    displayName: "Michael Whelan",
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 156000,
  },
  {
    id: "12",
    username: "huleeb",
    displayName: "huleeb",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    verified: true,
    followersCount: 234000,
  },
];

const artworkImages = [
  { url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800", ratio: 1.2 },
  { url: "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=800", ratio: 0.8 },
  { url: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=800", ratio: 1.0 },
  { url: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800", ratio: 1.33 },
  { url: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800", ratio: 0.75 },
  { url: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800", ratio: 1.5 },
  { url: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=800", ratio: 1.0 },
  { url: "https://images.unsplash.com/photo-1573096108468-702f6014ef28?w=800", ratio: 0.9 },
  { url: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800", ratio: 1.1 },
  { url: "https://images.unsplash.com/photo-1561059488-916d69792237?w=800", ratio: 1.25 },
  { url: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800", ratio: 0.85 },
  { url: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=800", ratio: 1.4 },
  { url: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800", ratio: 1.0 },
  { url: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800", ratio: 0.7 },
  { url: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800", ratio: 1.15 },
  { url: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800", ratio: 1.0 },
  { url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800", ratio: 0.95 },
  { url: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800", ratio: 1.3 },
  { url: "https://images.unsplash.com/photo-1482160549825-59d1b23cb208?w=800", ratio: 1.0 },
  { url: "https://images.unsplash.com/photo-1493210977798-4f655ac200a9?w=800", ratio: 0.8 },
  { url: "https://images.unsplash.com/photo-1558865869-c93f6f8482af?w=800", ratio: 1.2 },
  { url: "https://images.unsplash.com/photo-1555448248-2571daf6344b?w=800", ratio: 1.0 },
  { url: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800", ratio: 0.85 },
  { url: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800", ratio: 1.1 },
];

function generateMockArtworks(): Artwork[] {
  return artworkImages.map((img, index) => {
    const artist = mockArtists[index % mockArtists.length];
    return {
      id: `artwork-${index + 1}`,
      artistId: artist.id,
      artist,
      imageUrl: img.url,
      title: `Artwork ${index + 1}`,
      description: "A beautiful piece of digital art",
      likesCount: Math.floor(Math.random() * 500) + 10,
      commentsCount: Math.floor(Math.random() * 50),
      isLiked: Math.random() > 0.7,
      hasContentWarning: Math.random() > 0.9,
      contentWarningShown: false,
      createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      aspectRatio: img.ratio,
    };
  });
}

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Caraversary 2026!",
    subtitle: "[Event]",
    imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&h=340&fit=crop",
    linkUrl: "#",
  },
  {
    id: "2",
    title: "Huevember 2025!",
    subtitle: "[Event]",
    imageUrl: "https://images.unsplash.com/photo-1502691876148-a84978e59af8?w=600&h=340&fit=crop",
    linkUrl: "#",
  },
  {
    id: "3",
    title: "Plantober 2025 Challenge",
    subtitle: "[Event]",
    imageUrl: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=340&fit=crop",
    linkUrl: "#",
  },
  {
    id: "4",
    title: "Join us for Selftember!",
    subtitle: "[Event]",
    imageUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=340&fit=crop",
    linkUrl: "#",
  },
  {
    id: "5",
    title: "Smaugust Challenge",
    subtitle: "[Event]",
    imageUrl: "https://images.unsplash.com/photo-1577083552792-a0d461cb1dd6?w=600&h=340&fit=crop",
    linkUrl: "#",
  },
  {
    id: "6",
    title: "March of Robots Challenge",
    subtitle: "[Event]",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=340&fit=crop",
    linkUrl: "#",
  },
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private artworks: Artwork[];
  private events: Event[];

  constructor() {
    this.users = new Map();
    this.artworks = generateMockArtworks();
    this.events = mockEvents;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getEvents(): Promise<Event[]> {
    return this.events;
  }

  async getArtworks(tab: string): Promise<Artwork[]> {
    let artworks = [...this.artworks];
    
    if (tab === "latest") {
      artworks.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (tab === "following") {
      artworks = artworks.filter((_, i) => i % 3 === 0);
    }
    
    for (let i = artworks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [artworks[i], artworks[j]] = [artworks[j], artworks[i]];
    }
    
    return artworks;
  }

  async likeArtwork(id: string): Promise<void> {
    const artwork = this.artworks.find(a => a.id === id);
    if (artwork) {
      artwork.isLiked = !artwork.isLiked;
      artwork.likesCount += artwork.isLiked ? 1 : -1;
    }
  }
}

export const storage = new MemStorage();
