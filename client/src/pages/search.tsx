import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/header";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BadgeCheck, Users, Image, MessageSquare, Loader2, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Artist {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  followersCount?: number;
}

interface Artwork {
  id: string;
  title: string;
  artist: string;
  artistDisplayName?: string;
  artistAvatarUrl?: string | null;
  imageUrl: string;
  thumbnailUrl?: string | null;
  mediaType?: string;
  description: string | null;
  likes: number;
  views: number;
  commentsCount?: number;
  repostsCount?: number;
}

export default function SearchPage() {
  const [location, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [artists, setArtists] = useState<Artist[]>([]);
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [allArtworks, setAllArtworks] = useState<Artwork[]>([]); // Cache all artworks
  const [isFetched, setIsFetched] = useState(false); // Track if data is fetched
  
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const query = searchParams.get("q") || "";
  
  console.log('Current location:', location);
  console.log('Search query from URL:', query);

  // Fetch all artworks once on mount
  useEffect(() => {
    if (!isFetched) {
      fetchAllArtworks();
    }
  }, [isFetched]);

  // Search when query changes
  useEffect(() => {
    console.log('Search effect triggered:', { query, artworksCount: allArtworks.length });
    
    if (allArtworks.length > 0) {
      // If query is empty or just whitespace, show all artworks
      if (!query || query.trim() === '') {
        setArtworks(allArtworks);
        
        // Extract unique artists from all artworks
        const uniqueArtists = new Map<string, Artist>();
        allArtworks.forEach((artwork: Artwork) => {
          const username = artwork.artist.toLowerCase();
          if (!uniqueArtists.has(username)) {
            uniqueArtists.set(username, {
              id: username,
              username: artwork.artist,
              displayName: artwork.artistDisplayName || artwork.artist,
              avatarUrl: artwork.artistAvatarUrl || null,
            });
          }
        });
        setArtists(Array.from(uniqueArtists.values()));
        setIsLoading(false);
      } else {
        searchContent(query);
      }
    } else if (allArtworks.length === 0) {
      // Still loading artworks
      setIsLoading(true);
    }
  }, [query, allArtworks.length]);

  const fetchAllArtworks = async () => {
    if (isFetched) return; // Prevent multiple fetches
    
    try {
      console.log('Fetching all artworks...');
      const response = await fetch('/api/artworks');
      if (response.ok) {
        const data = await response.json();
        console.log('Fetched artworks:', data.length);
        if (data.length > 0) {
          console.log('Sample artwork:', data[0]);
        }
        setAllArtworks(data);
        setIsFetched(true);
        
        // If there's a query, search immediately after fetching
        if (query) {
          console.log('Auto-searching after fetch for query:', query);
          searchContentWithData(query, data);
        } else {
          setIsLoading(false);
        }
      } else {
        console.error('Failed to fetch artworks:', response.status);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error fetching artworks:', error);
      setIsLoading(false);
    }
  };

  const searchContentWithData = (searchQuery: string, artworksData: Artwork[]) => {
    setIsLoading(true);
    try {
      console.log('=== SEARCH DEBUG ===');
      console.log('Search query:', searchQuery);
      console.log('Total artworks:', artworksData.length);
      
      const searchLower = searchQuery.toLowerCase();
      const filteredArtworks = artworksData.filter((artwork: Artwork) => {
        const titleMatch = artwork.title?.toLowerCase().includes(searchLower);
        const artistMatch = artwork.artist?.toLowerCase().includes(searchLower);
        const displayNameMatch = artwork.artistDisplayName?.toLowerCase().includes(searchLower);
        const descMatch = artwork.description?.toLowerCase().includes(searchLower);
        
        const matches = titleMatch || artistMatch || displayNameMatch || descMatch;
        
        if (matches) {
          console.log('Found match:', {
            title: artwork.title,
            artist: artwork.artist,
            displayName: artwork.artistDisplayName,
            titleMatch,
            artistMatch,
            displayNameMatch,
            descMatch
          });
        }
        
        return matches;
      });
      
      console.log('Filtered artworks:', filteredArtworks.length);
      setArtworks(filteredArtworks);
      
      // Extract unique artists
      const uniqueArtists = new Map<string, Artist>();
      filteredArtworks.forEach((artwork: Artwork) => {
        const username = artwork.artist.toLowerCase();
        if (!uniqueArtists.has(username)) {
          uniqueArtists.set(username, {
            id: username,
            username: artwork.artist,
            displayName: artwork.artistDisplayName || artwork.artist,
            avatarUrl: artwork.artistAvatarUrl || null,
          });
        }
      });
      
      console.log('Unique artists:', uniqueArtists.size);
      setArtists(Array.from(uniqueArtists.values()));
      console.log('===================');
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const searchContent = async (searchQuery: string) => {
    searchContentWithData(searchQuery, allArtworks);
  };

  const totalResults = artists.length + artworks.length;

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-semibold text-white mb-2">
          Search results for "{query}"
        </h1>
        <p className="text-zinc-400 text-sm mb-6">
          Found {totalResults} results
        </p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-zinc-900 border border-zinc-800 mb-6">
            <TabsTrigger value="all" className="data-[state=active]:bg-zinc-800" data-testid="tab-all">
              All ({totalResults})
            </TabsTrigger>
            <TabsTrigger value="artists" className="data-[state=active]:bg-zinc-800" data-testid="tab-artists">
              Artists ({artists.length})
            </TabsTrigger>
            <TabsTrigger value="posts" className="data-[state=active]:bg-zinc-800" data-testid="tab-posts">
              Posts ({artworks.length})
            </TabsTrigger>
          </TabsList>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
            </div>
          ) : (
            <>
              <TabsContent value="all" className="space-y-8">
                {/* Artists Section */}
                {artists.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="w-4 h-4 text-zinc-400" />
                      <h2 className="text-white font-medium">Artists</h2>
                    </div>
                    <div className="space-y-3">
                      {artists.slice(0, 5).map((artist) => (
                        <div 
                          key={artist.id} 
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-900/50 transition-colors cursor-pointer" 
                          onClick={() => setLocation(`/profile/${artist.username}`)}
                          data-testid={`artist-${artist.id}`}
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={artist.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(artist.displayName)}&background=random`} />
                              <AvatarFallback className="bg-zinc-800">{artist.displayName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-1">
                                <span className="text-white font-medium text-sm">{artist.displayName}</span>
                              </div>
                              <span className="text-zinc-500 text-xs">@{artist.username}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Posts Section */}
                {artworks.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <Image className="w-4 h-4 text-zinc-400" />
                      <h2 className="text-white font-medium">Posts</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {artworks.slice(0, 6).map((artwork) => (
                        <div 
                          key={artwork.id} 
                          className="group cursor-pointer" 
                          onClick={() => {
                            const username = artwork.artist?.toLowerCase().replace(/\s+/g, '') || 'user';
                            const path = artwork.mediaType === 'video' ? 'videos' : 'photos';
                            setLocation(`/${username}/${path}/${artwork.id}`);
                          }}
                          data-testid={`post-${artwork.id}`}
                        >
                          <div className="relative overflow-hidden rounded-lg aspect-square bg-zinc-900">
                            {artwork.mediaType === 'video' && artwork.thumbnailUrl ? (
                              <>
                                <img 
                                  src={artwork.thumbnailUrl} 
                                  alt={artwork.title} 
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                                    <Video className="w-6 h-6 text-white" />
                                  </div>
                                </div>
                              </>
                            ) : (
                              <img 
                                src={artwork.imageUrl} 
                                alt={artwork.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="mt-2">
                            <p className="text-white text-sm font-medium truncate">{artwork.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Avatar className="w-5 h-5">
                                <AvatarImage src={artwork.artistAvatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(artwork.artistDisplayName || artwork.artist)}&background=random`} />
                                <AvatarFallback className="bg-zinc-800 text-[10px]">{(artwork.artistDisplayName || artwork.artist)[0]}</AvatarFallback>
                              </Avatar>
                              <span className="text-zinc-400 text-xs truncate">{artwork.artistDisplayName || artwork.artist}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* No Results */}
                {artists.length === 0 && artworks.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-zinc-400 text-lg">No results found for "{query}"</p>
                    <p className="text-zinc-500 text-sm mt-2">Try searching with different keywords</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="artists">
                {artists.length > 0 ? (
                  <div className="space-y-3">
                    {artists.map((artist) => (
                      <div 
                        key={artist.id} 
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-900/50 transition-colors cursor-pointer"
                        onClick={() => setLocation(`/profile/${artist.username}`)}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={artist.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(artist.displayName)}&background=random`} />
                            <AvatarFallback className="bg-zinc-800">{artist.displayName[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-1">
                              <span className="text-white font-medium">{artist.displayName}</span>
                            </div>
                            <span className="text-zinc-500 text-sm">@{artist.username}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-zinc-400">No artists found</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="posts">
                {artworks.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {artworks.map((artwork) => (
                      <div 
                        key={artwork.id} 
                        className="group cursor-pointer"
                        onClick={() => {
                          const username = artwork.artist?.toLowerCase().replace(/\s+/g, '') || 'user';
                          const path = artwork.mediaType === 'video' ? 'videos' : 'photos';
                          setLocation(`/${username}/${path}/${artwork.id}`);
                        }}
                      >
                        <div className="relative overflow-hidden rounded-lg aspect-square bg-zinc-900">
                          {artwork.mediaType === 'video' && artwork.thumbnailUrl ? (
                            <>
                              <img 
                                src={artwork.thumbnailUrl} 
                                alt={artwork.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                                  <Video className="w-6 h-6 text-white" />
                                </div>
                              </div>
                            </>
                          ) : (
                            <img 
                              src={artwork.imageUrl} 
                              alt={artwork.title} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                            />
                          )}
                        </div>
                        <p className="text-white text-sm mt-2 truncate">{artwork.title}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-zinc-400">No posts found</p>
                  </div>
                )}
              </TabsContent>
            </>
          )}
        </Tabs>
      </div>
    </div>
  );
}
