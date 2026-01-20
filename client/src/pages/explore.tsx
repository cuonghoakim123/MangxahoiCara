import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { EventsBanner } from "@/components/events-banner";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Repeat2, Heart, Bookmark, Link2, MoreHorizontal, List, LayoutGrid, BadgeCheck } from "lucide-react";
import type { FeedTab, Artwork, Event } from "@shared/schema";

const feedPosts = [
  {
    id: "1",
    author: {
      name: "Kris Akitsuki Embroidery Art",
      username: "krisakitsuki",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "3d",
    content: "Merry-Go-Unbound !\n\nThis art is all hand embroidered.\nSize of the work: Approximately 85cm in diameter.",
    hashtags: ["embroidery", "handmade", "art"],
    images: [
      "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518173946687-a4c036bc613c?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=650&h=600&fit=crop",
    ],
    stats: { comments: 43, reposts: 34, likes: 274 },
  },
  {
    id: "2",
    author: {
      name: "Yuumei Art",
      username: "yuumeiart",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "1d",
    content: "It's still very wintery here in Sweden, so there has been lots of inspiration for snowy wonders\n\nClick here to see the photos that I took as inspiration!",
    hashtags: ["winter", "snow", "landscape"],
    images: [
      "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=650&h=600&fit=crop",
    ],
    stats: { comments: 89, reposts: 156, likes: 1247 },
  },
  {
    id: "3",
    author: {
      name: "Nathan Fowkes",
      username: "nathanfowkes",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "2d",
    content: "I haven't posted a sketch on my socials in a while, but if you're interested in seeing my paintings as I work on them, check out my Discord where I post all sorts of work in progress...",
    hashtags: ["sketch", "painting", "wip"],
    images: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=650&h=600&fit=crop",
    ],
    stats: { comments: 28, reposts: 19, likes: 423 },
  },
  {
    id: "4",
    author: {
      name: "AkaDoodles",
      username: "akadoodles",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      verified: false,
    },
    timeAgo: "4d",
    content: "Some random stuff from my lunch breaks",
    hashtags: ["2dwork", "coloredpencils", "sketch"],
    images: [
      "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=650&h=600&fit=crop",
    ],
    stats: { comments: 12, reposts: 8, likes: 156 },
  },
  {
    id: "5",
    author: {
      name: "Naiia",
      username: "naiia",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "5d",
    content: "Character from my upcoming comic POMA",
    hashtags: ["comic", "character", "illustration"],
    images: [
      "https://images.unsplash.com/photo-1573096108468-702f6014ef28?w=650&h=600&fit=crop",
    ],
    stats: { comments: 67, reposts: 45, likes: 892 },
  },
  {
    id: "6",
    author: {
      name: "huleeb",
      username: "huleeb",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "6d",
    content: "Oh, how many trouble I had finding time to draw among all of the things that are happening right now. Yet still here I am with something new to drop for you to see.\n\nI was familiar with Jack Stauber's music for a really long time, but got hooked up on it...",
    hashtags: ["digitalart", "illustration", "fanart"],
    images: [
      "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=650&h=600&fit=crop",
    ],
    stats: { comments: 34, reposts: 21, likes: 567 },
    showMore: true,
  },
  {
    id: "7",
    author: {
      name: "Michael Whelan",
      username: "michaelwhelan",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
      verified: true,
    },
    timeAgo: "1w",
    content: "glad I still draw, and I still wanna draw for another 10 years, even more if possible",
    hashtags: ["art", "motivation", "drawing"],
    images: [
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=650&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549490349-8643362247b5?w=650&h=600&fit=crop",
    ],
    stats: { comments: 156, reposts: 89, likes: 2341 },
  },
];

const latestDiscussions = [
  { id: "1", user: "Hanairo", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop", message: "@nasariie Oh, sorry I was mistaken. Y ...", replies: 10, artworkAvatar: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=50&h=50&fit=crop" },
  { id: "2", user: "Bri", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop", message: "This piece has a nice illustrative and c ...", replies: 7, artworkAvatar: "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=50&h=50&fit=crop" },
  { id: "3", user: "Blaze", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop", message: "This is so nice, I love the color pallet ...", replies: 1, artworkAvatar: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=50&h=50&fit=crop" },
  { id: "4", user: "Alena Vyshemirskaia", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop", message: "@ufogabb Thank you :)", replies: 2, artworkAvatar: "https://images.unsplash.com/photo-1573096108468-702f6014ef28?w=50&h=50&fit=crop" },
  { id: "5", user: "Will", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop", message: "It's gonna blow everyone's mind when the ...", replies: 6, artworkAvatar: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=50&h=50&fit=crop" },
];

const openTalk = [
  { id: "1", user: "KianMarsRover", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop", message: "Do you treat different social media platforms the same? Or do all of your social ...", replies: 30 },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<"discover" | "latest">("discover");
  const [postFilter, setPostFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const { data: events = [], isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Events Banner */}
      <EventsBanner events={events} isLoading={eventsLoading} />
      
      {/* Discover/Latest Tabs */}
      <div className="flex items-center justify-center gap-8 py-4 border-b border-zinc-800">
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "discover" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("discover")}
          data-testid="tab-discover"
        >
          Discover
        </button>
        <button 
          className={`text-sm font-medium transition-colors ${activeTab === "latest" ? "text-white" : "text-zinc-500 hover:text-white"}`}
          onClick={() => setActiveTab("latest")}
          data-testid="tab-latest"
        >
          Latest
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-8">
          {/* Left Column - Feed */}
          <div className="flex-1 max-w-xl">
            {/* Filter Tabs and View Toggle */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 flex-wrap">
                {["All", "Portfolio", "Timeline", "Text", "Reposts"].map((filter) => (
                  <button
                    key={filter}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                      postFilter === filter 
                        ? "border-white text-white bg-white/10" 
                        : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white"
                    }`}
                    onClick={() => setPostFilter(filter)}
                    data-testid={`filter-${filter.toLowerCase()}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <span>View:</span>
                <button 
                  className={`p-1 transition-colors ${viewMode === "list" ? "text-white" : "hover:text-white"}`}
                  onClick={() => setViewMode("list")}
                  data-testid="view-list"
                >
                  <List className="w-4 h-4" />
                </button>
                <button 
                  className={`p-1 transition-colors ${viewMode === "grid" ? "text-white" : "hover:text-white"}`}
                  onClick={() => setViewMode("grid")}
                  data-testid="view-grid"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-0">
              {feedPosts.map((post) => (
                <article key={post.id} className="border-b border-zinc-800 py-4" data-testid={`post-${post.id}`}>
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                        <AvatarFallback className="bg-zinc-800 text-white">{post.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1">
                          <span className="text-white font-semibold text-sm hover:underline cursor-pointer">{post.author.name}</span>
                          {post.author.verified && (
                            <BadgeCheck className="w-4 h-4 text-blue-500 fill-blue-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-zinc-500 text-xs">
                          <span>@{post.author.username}</span>
                          <span>•</span>
                          <span>{post.timeAgo}</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-zinc-500 hover:text-white p-1 transition-colors" data-testid={`post-menu-${post.id}`}>
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Post Content */}
                  <div className="mb-3">
                    <p className="text-white text-sm whitespace-pre-line leading-relaxed">
                      {post.content}
                      {post.showMore && (
                        <button className="ml-1 font-semibold text-gray-500 hover:text-blue-400 transition-colors" data-testid={`show-more-${post.id}`}>
                          show more
                        </button>
                      )}
                    </p>
                    {post.hashtags && post.hashtags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {post.hashtags.map((tag) => (
                          <a 
                            key={tag}
                            href={`/search?q=${tag}&type=posts`}
                            className="text-blue-500 hover:text-blue-400 text-sm transition-colors"
                            data-testid={`hashtag-${tag}`}
                          >
                            #{tag}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Post Images */}
                  <div className="relative mt-3 w-full">
                    {post.images.length === 1 ? (
                      <div className="relative w-full overflow-hidden">
                        <img
                          alt="post-img-1"
                          loading="lazy"
                          className="relative max-h-128 rounded object-contain object-center hover:cursor-pointer"
                          src={post.images[0]}
                        />
                      </div>
                    ) : post.images.length === 2 ? (
                      <div className="grid grid-cols-2 gap-1">
                        {post.images.map((img, idx) => (
                          <div key={idx} className="relative w-full overflow-hidden">
                            <img
                              alt={`post-img-${idx + 1}`}
                              loading="lazy"
                              className="relative h-48 w-full rounded object-cover object-center hover:cursor-pointer"
                              src={img}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 grid-rows-2 gap-1 max-h-96">
                        {post.images.slice(0, 4).map((img, idx) => (
                          <div key={idx} className="relative w-full overflow-hidden">
                            <img
                              alt={`post-img-${idx + 1}`}
                              loading="lazy"
                              className="relative h-full max-h-48 w-full rounded object-cover object-center hover:cursor-pointer"
                              src={img}
                            />
                          </div>
                        ))}
                        {post.images.length > 1 && (
                          <button 
                            className="absolute bottom-2 right-2 bg-white text-black px-4 py-1.5 rounded text-sm font-medium hover:bg-gray-200 transition-colors z-10"
                            data-testid={`view-more-${post.id}`}
                          >
                            View More
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Post Stats/Actions */}
                  <div className="flex items-center gap-5 mt-4 text-zinc-400">
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors group" data-testid={`comment-${post.id}`}>
                      <MessageCircle className="w-[18px] h-[18px]" />
                      <span className="text-sm">{post.stats.comments}</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-green-500 transition-colors group" data-testid={`repost-${post.id}`}>
                      <Repeat2 className="w-[18px] h-[18px]" />
                      <span className="text-sm">{post.stats.reposts}</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-red-500 transition-colors group" data-testid={`like-${post.id}`}>
                      <Heart className="w-[18px] h-[18px]" />
                      <span className="text-sm">{post.stats.likes}</span>
                    </button>
                    <button className="hover:text-white transition-colors ml-auto" data-testid={`bookmark-${post.id}`}>
                      <Bookmark className="w-[18px] h-[18px]" />
                    </button>
                    <button className="hover:text-white transition-colors" data-testid={`share-${post.id}`}>
                      <Link2 className="w-[18px] h-[18px]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            {/* Latest Discussions */}
            <div className="mb-8">
              <h3 className="text-white font-semibold mb-4 text-base">Latest Discussions</h3>
              <div className="space-y-4">
                {latestDiscussions.map((discussion) => (
                  <div key={discussion.id} className="flex items-start gap-3 group cursor-pointer" data-testid={`discussion-${discussion.id}`}>
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={discussion.avatar} alt={discussion.user} />
                      <AvatarFallback className="bg-zinc-800 text-white text-xs">{discussion.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm leading-snug">
                        <span className="text-white font-medium group-hover:underline">{discussion.user}:</span>{" "}
                        <span className="text-zinc-400">{discussion.message}</span>
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-zinc-500 text-xs">
                        <MessageCircle className="w-3 h-3" />
                        <span>{discussion.replies}</span>
                      </div>
                    </div>
                    <Avatar className="w-8 h-8 flex-shrink-0 rounded">
                      <AvatarImage src={discussion.artworkAvatar} className="rounded" />
                      <AvatarFallback className="bg-zinc-800 rounded">A</AvatarFallback>
                    </Avatar>
                  </div>
                ))}
              </div>
              <button className="text-zinc-500 text-sm mt-4 hover:text-white transition-colors" data-testid="view-more-discussions">
                View more
              </button>
            </div>

            {/* Open Talk */}
            <div>
              <h3 className="text-white font-semibold mb-4 text-base">Open Talk</h3>
              <div className="space-y-4">
                {openTalk.map((talk) => (
                  <div key={talk.id} className="flex items-start gap-3 group cursor-pointer" data-testid={`talk-${talk.id}`}>
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={talk.avatar} alt={talk.user} />
                      <AvatarFallback className="bg-zinc-800 text-white text-xs">{talk.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm leading-snug">
                        <span className="text-white font-medium group-hover:underline">{talk.user}:</span>{" "}
                        <span className="text-zinc-400">{talk.message}</span>
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-zinc-500 text-xs">
                        <MessageCircle className="w-3 h-3" />
                        <span>{talk.replies}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
