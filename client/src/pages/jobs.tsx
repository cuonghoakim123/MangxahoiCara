import { useState, useMemo } from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Globe, Briefcase, Search, Building2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const heroArtwork = "/attached_assets/image_1768870795003.png";

const mockJobs = [
  {
    id: "1",
    title: "Game Art Director",
    company: "The Iterative Collective",
    avatar: "",
    avatarColor: "bg-amber-500",
    location: "Jakarta, Indonesia",
    isOnSite: true,
    isRemote: false,
    jobType: "Full-Time",
    experience: "Senior",
    postedDate: "Oct 30, 2025",
  },
  {
    id: "2",
    title: "Senior Concept Artist",
    company: "Servellina Unipessoal LDA",
    avatar: "",
    avatarColor: "bg-pink-400",
    location: "Portugal",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    experience: "Senior",
    postedDate: "Sep 1, 2025",
  },
  {
    id: "3",
    title: "Anime Animation Supervisor",
    company: "Buta Productions",
    avatar: "",
    avatarColor: "bg-red-500",
    location: "Remote",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    experience: "Mid-Level",
    postedDate: "Mar 3, 2025",
  },
  {
    id: "4",
    title: "2D Anime Compositor",
    company: "Buta Productions",
    avatar: "",
    avatarColor: "bg-red-500",
    location: "Remote",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    experience: "Mid-Level",
    postedDate: "Mar 3, 2025",
  },
  {
    id: "5",
    title: "Key Animator",
    company: "Buta Productions",
    avatar: "",
    avatarColor: "bg-red-500",
    location: "Remote",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    experience: "Junior",
    postedDate: "Mar 3, 2025",
  },
  {
    id: "6",
    title: "UI/UX Designer",
    company: "Creative Studios",
    avatar: "",
    avatarColor: "bg-blue-500",
    location: "San Francisco, USA",
    isOnSite: true,
    isRemote: true,
    jobType: "Full-Time",
    experience: "Mid-Level",
    postedDate: "Jan 15, 2026",
  },
  {
    id: "7",
    title: "3D Character Artist",
    company: "GameForge",
    avatar: "",
    avatarColor: "bg-green-500",
    location: "London, UK",
    isOnSite: false,
    isRemote: true,
    jobType: "Full-Time",
    experience: "Senior",
    postedDate: "Jan 10, 2026",
  },
];

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilters, setLocationFilters] = useState<string[]>([]);
  const [jobTypeFilters, setJobTypeFilters] = useState<string[]>([]);
  const [experienceFilters, setExperienceFilters] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const filteredJobs = useMemo(() => {
    return mockJobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           job.company.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesLocation = locationFilters.length === 0 || 
        (locationFilters.includes("On-Site") && job.isOnSite) ||
        (locationFilters.includes("Remote") && job.isRemote) ||
        (locationFilters.includes("Hybrid") && job.isOnSite && job.isRemote);
      
      const matchesJobType = jobTypeFilters.length === 0 || jobTypeFilters.includes(job.jobType);
      
      const matchesExperience = experienceFilters.length === 0 || experienceFilters.includes(job.experience);
      
      return matchesSearch && matchesLocation && matchesJobType && matchesExperience;
    });
  }, [searchQuery, locationFilters, jobTypeFilters, experienceFilters]);

  const toggleFilter = (filter: string, filterType: 'location' | 'jobType' | 'experience') => {
    const setFilter = filterType === 'location' ? setLocationFilters : 
                      filterType === 'jobType' ? setJobTypeFilters : setExperienceFilters;
    const currentFilters = filterType === 'location' ? locationFilters : 
                           filterType === 'jobType' ? jobTypeFilters : experienceFilters;
    
    if (currentFilters.includes(filter)) {
      setFilter(currentFilters.filter(f => f !== filter));
    } else {
      setFilter([...currentFilters, filter]);
    }
  };

  const handleApplyJob = (jobTitle: string) => {
    toast({
      title: "Application Started",
      description: `Starting application for ${jobTitle}`,
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Hero Banner */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={heroArtwork}
          alt="Jobs banner"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4 md:left-8">
          <h1 className="text-2xl font-semibold text-white">Jobs</h1>
          <p className="text-zinc-400 text-sm">Find jobs on Cara</p>
          <p className="text-zinc-500 text-xs mt-1">{filteredJobs.length} Job(s)</p>
        </div>
        <div className="absolute bottom-4 right-4 md:right-8 flex items-end gap-2">
          <Button
            variant="outline"
            size="sm"
            className="bg-white text-black hover:bg-zinc-200 border-0 transition-colors"
            data-testid="button-post-job"
          >
            Post Job
          </Button>
          <span className="text-xs text-zinc-500">Art by Tobias Kwan</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-6 max-w-7xl mx-auto">
        {/* Job Listings */}
        <div className="flex-1 space-y-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-12">
              <Building2 className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-400">No jobs found matching your criteria</p>
              <p className="text-zinc-500 text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                className="flex items-start gap-4 p-4 rounded-lg cursor-pointer hover:bg-zinc-900/50 transition-colors group"
                onClick={() => handleApplyJob(job.title)}
                data-testid={`job-card-${job.id}`}
              >
                <Avatar className="h-10 w-10 rounded-full ring-2 ring-transparent group-hover:ring-zinc-700 transition-all">
                  <AvatarImage src={job.avatar} />
                  <AvatarFallback className={`${job.avatarColor} text-white text-sm`}>
                    {job.company.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white text-sm group-hover:text-blue-400 transition-colors">{job.title}</h3>
                  <p className="text-zinc-500 text-xs">{job.company}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {job.location}
                    </span>
                    {job.isOnSite && (
                      <span className="flex items-center gap-1 text-green-500">
                        <Briefcase className="h-3 w-3" />
                        On-Site
                      </span>
                    )}
                    {job.isRemote && (
                      <span className="flex items-center gap-1 text-blue-400">
                        <Globe className="h-3 w-3" />
                        Remote
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      {job.jobType}
                    </span>
                  </div>
                </div>
                
                <div className="text-xs text-zinc-500 whitespace-nowrap">
                  Posted {job.postedDate}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input
              type="search"
              placeholder="Search jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-zinc-900 border-zinc-700 text-sm placeholder:text-zinc-500 focus:border-zinc-600 transition-colors"
              data-testid="input-job-search"
            />
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Location Type</h4>
            <div className="space-y-2">
              {["On-Site", "Remote", "Hybrid"].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox 
                    id={`loc-${type}`} 
                    checked={locationFilters.includes(type)}
                    onCheckedChange={() => toggleFilter(type, 'location')}
                    className="border-zinc-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" 
                  />
                  <Label htmlFor={`loc-${type}`} className="text-sm text-zinc-300 cursor-pointer hover:text-white transition-colors">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Job Type</h4>
            <div className="space-y-2">
              {["Full-Time", "Part-Time", "Contract/Freelance", "Internships"].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox 
                    id={`job-${type}`}
                    checked={jobTypeFilters.includes(type)}
                    onCheckedChange={() => toggleFilter(type, 'jobType')}
                    className="border-zinc-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" 
                  />
                  <Label htmlFor={`job-${type}`} className="text-sm text-zinc-300 cursor-pointer hover:text-white transition-colors">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Experience</h4>
            <div className="space-y-2">
              {["Junior", "Mid-Level", "Senior"].map((level) => (
                <div key={level} className="flex items-center gap-2">
                  <Checkbox 
                    id={`exp-${level}`}
                    checked={experienceFilters.includes(level)}
                    onCheckedChange={() => toggleFilter(level, 'experience')}
                    className="border-zinc-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" 
                  />
                  <Label htmlFor={`exp-${level}`} className="text-sm text-zinc-300 cursor-pointer hover:text-white transition-colors">
                    {level}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Industry</h4>
            <Select>
              <SelectTrigger className="bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-600 transition-colors" data-testid="select-industry">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-700">
                <SelectItem value="gaming">Gaming</SelectItem>
                <SelectItem value="animation">Animation</SelectItem>
                <SelectItem value="film">Film & TV</SelectItem>
                <SelectItem value="advertising">Advertising</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Software</h4>
            <Select>
              <SelectTrigger className="bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-600 transition-colors" data-testid="select-software">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-700">
                <SelectItem value="photoshop">Photoshop</SelectItem>
                <SelectItem value="illustrator">Illustrator</SelectItem>
                <SelectItem value="blender">Blender</SelectItem>
                <SelectItem value="maya">Maya</SelectItem>
                <SelectItem value="unity">Unity</SelectItem>
                <SelectItem value="unreal">Unreal Engine</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Clear Filters */}
          {(locationFilters.length > 0 || jobTypeFilters.length > 0 || experienceFilters.length > 0) && (
            <Button
              variant="outline"
              size="sm"
              className="w-full border-zinc-700 text-zinc-400 hover:text-white"
              onClick={() => {
                setLocationFilters([]);
                setJobTypeFilters([]);
                setExperienceFilters([]);
              }}
              data-testid="button-clear-filters"
            >
              Clear All Filters
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
