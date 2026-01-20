import { Header } from "@/components/header";
import { Briefcase } from "lucide-react";

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="flex flex-col items-center justify-center px-4 py-16 md:py-24">
        <div className="max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-zinc-800 rounded-full">
              <Briefcase className="h-12 w-12 text-zinc-400" />
            </div>
          </div>
          
          <h1 className="text-3xl font-semibold text-white mb-4">Jobs</h1>
          <p className="text-zinc-400 text-lg mb-8">
            Find creative opportunities and connect with companies looking for talented artists.
          </p>
          
          <p className="text-zinc-500 text-sm">
            Job listings coming soon. Check back later!
          </p>
        </div>
      </main>
    </div>
  );
}
