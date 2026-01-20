import { Header } from "@/components/header";
import { FileText } from "lucide-react";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="flex flex-col items-center justify-center px-4 py-16 md:py-24">
        <div className="max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-zinc-800 rounded-full">
              <FileText className="h-12 w-12 text-zinc-400" />
            </div>
          </div>
          
          <h1 className="text-3xl font-semibold text-white mb-4">Blog</h1>
          <p className="text-zinc-400 text-lg mb-8">
            Stay updated with the latest news, features, and stories from the Cara community.
          </p>
          
          <p className="text-zinc-500 text-sm">
            Blog posts coming soon. Check back later!
          </p>
        </div>
      </main>
    </div>
  );
}
