import { useState } from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Globe, Briefcase, Search } from "lucide-react";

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
    postedDate: "Oct 30, 2025",
  },
  {
    id: "2",
    title: "CLOSED POSITION",
    company: "Servellina Unipessoal LDA",
    avatar: "",
    avatarColor: "bg-pink-400",
    location: "Portugal",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    postedDate: "Sep 1, 2025",
  },
  {
    id: "3",
    title: "作監/ Anime Animation supervisor",
    company: "Buta Prodroductions",
    avatar: "",
    avatarColor: "bg-red-500",
    location: "On the internet baby!",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    postedDate: "Mar 3, 2025",
  },
  {
    id: "4",
    title: "撮影/ 2D anime Compositor",
    company: "Buta Productions",
    avatar: "",
    avatarColor: "bg-red-500",
    location: "On the internet baby!",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    postedDate: "Mar 3, 2025",
  },
  {
    id: "5",
    title: "原画 Genga/Key Animator",
    company: "Buta Productions",
    avatar: "",
    avatarColor: "bg-red-500",
    location: "On the internet baby!",
    isOnSite: false,
    isRemote: true,
    jobType: "Contract/Freelance",
    postedDate: "Mar 3, 2025",
  },
];

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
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
          <p className="text-zinc-500 text-xs mt-1">215 Job(s)</p>
        </div>
        <div className="absolute bottom-4 right-4 md:right-8 flex items-end gap-2">
          <Button
            variant="outline"
            size="sm"
            className="bg-white text-black hover:bg-zinc-200 border-0"
            data-testid="button-post-job"
          >
            Post Job
          </Button>
          <span className="text-xs text-zinc-500">Art by Tobias Kwan</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-6 max-w-7xl mx-auto">
        <div className="flex-1 space-y-1">
          {mockJobs.map((job) => (
            <div
              key={job.id}
              className="flex items-start gap-4 p-4 hover-elevate rounded-lg cursor-pointer"
              data-testid={`job-card-${job.id}`}
            >
              <Avatar className="h-10 w-10 rounded-full">
                <AvatarImage src={job.avatar} />
                <AvatarFallback className={`${job.avatarColor} text-white text-sm`}>
                  {job.company.charAt(0)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-white text-sm">{job.title}</h3>
                <p className="text-zinc-500 text-xs">{job.company}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {job.location}
                  </span>
                  {job.isOnSite && (
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      On-Site
                    </span>
                  )}
                  {job.isRemote && (
                    <span className="flex items-center gap-1">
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
          ))}
        </div>

        <div className="w-full lg:w-64 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-zinc-900 border-zinc-700 text-sm placeholder:text-zinc-500"
              data-testid="input-job-search"
            />
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium">Location Type</h4>
            <div className="space-y-2">
              {["On-Site", "Remote", "Hybrid"].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox id={`loc-${type}`} className="border-zinc-600 data-[state=checked]:bg-zinc-600" />
                  <Label htmlFor={`loc-${type}`} className="text-sm text-zinc-300 cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium">Job Type</h4>
            <div className="space-y-2">
              {["Full-Time", "Part-Time", "Contract/Freelance", "Internships"].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox id={`job-${type}`} className="border-zinc-600 data-[state=checked]:bg-zinc-600" />
                  <Label htmlFor={`job-${type}`} className="text-sm text-zinc-300 cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium">Experience</h4>
            <div className="space-y-2">
              {["Junior", "Mid-Level", "Senior"].map((level) => (
                <div key={level} className="flex items-center gap-2">
                  <Checkbox id={`exp-${level}`} className="border-zinc-600 data-[state=checked]:bg-zinc-600" />
                  <Label htmlFor={`exp-${level}`} className="text-sm text-zinc-300 cursor-pointer">
                    {level}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs text-zinc-500 font-medium">Industry</h4>
            <Select>
              <SelectTrigger className="bg-zinc-900 border-zinc-700 text-zinc-300" data-testid="select-industry">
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
            <h4 className="text-xs text-zinc-500 font-medium">Software</h4>
            <Select>
              <SelectTrigger className="bg-zinc-900 border-zinc-700 text-zinc-300" data-testid="select-software">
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
        </div>
      </div>
    </div>
  );
}
