import { useState } from "react";
import { useListPosts } from "@workspace/api-client-react";
import { PostCard } from "@/components/ui/PostCard";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PostList() {
  const [category, setCategory] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [searchInput, setSearchInput] = useState<string>("");

  const { data, isLoading } = useListPosts({ 
    limit: 20, 
    category: category || undefined,
    search: search || undefined
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const categories = [
    { id: "", label: "All Topics" },
    { id: "cx", label: "CX / Contact Center" },
    { id: "intelligent-enterprise", label: "Intelligent Enterprise" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
          Intelligence <span className="text-gradient">Library</span>
        </h1>
        <p className="text-xl text-white/60">
          Explore our complete collection of insights on customer experience and enterprise collaboration.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-md">
        
        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          <Filter className="w-5 h-5 text-white/40 ml-2 mr-1 flex-shrink-0" />
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300",
                category === c.id 
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(56,189,248,0.4)]" 
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="relative w-full md:w-80 flex-shrink-0">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </form>
      </div>

      {isLoading ? (
        <LoadingScreen />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data?.posts?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          
          {data?.posts?.length === 0 && (
            <div className="py-24 text-center glass-panel rounded-3xl flex flex-col items-center">
              <Search className="w-12 h-12 text-white/20 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
              <p className="text-white/50">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => { setCategory(""); setSearch(""); setSearchInput(""); }}
                className="mt-6 glass-button px-6 py-2 rounded-xl"
              >
                Clear all filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
