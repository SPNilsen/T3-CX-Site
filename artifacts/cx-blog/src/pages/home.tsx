import { useListPosts } from "@workspace/api-client-react";
import { PostCard } from "@/components/ui/PostCard";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  const { data, isLoading } = useListPosts({ limit: 6 });

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden rounded-b-[3rem] border-b border-white/5 mb-16 px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Hero background" 
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto text-center space-y-8 mt-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-primary/30 text-primary text-sm font-medium mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>The Future of Enterprise Collaboration</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-display font-extrabold text-white leading-tight"
          >
            Elevate your <br/>
            <span className="text-gradient">Customer Experience</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed"
          >
            Insights, strategies, and deep dives into Contact Center elite vendors (Webex, CXOne, Genesys) and Intelligent Enterprise solutions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link href="/posts" className="glass-button-primary px-8 py-4 rounded-2xl text-lg w-full sm:w-auto flex items-center justify-center gap-2 group">
              Explore Articles
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/about" className="glass-button px-8 py-4 rounded-2xl text-lg w-full sm:w-auto text-center">
              About the Author
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-2">Latest Intelligence</h2>
            <p className="text-white/50">Stay ahead of the curve with our recent insights.</p>
          </div>
          <Link href="/posts" className="hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium group">
            View all
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-panel h-96 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data?.posts?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            {data?.posts?.length === 0 && (
              <div className="col-span-full py-20 text-center glass-panel rounded-3xl">
                <p className="text-white/50 text-lg">No posts published yet.</p>
              </div>
            )}
          </div>
        )}
        
        <div className="mt-10 sm:hidden flex justify-center">
          <Link href="/posts" className="glass-button px-6 py-3 rounded-xl w-full text-center">
            View all articles
          </Link>
        </div>
      </section>
    </div>
  );
}
