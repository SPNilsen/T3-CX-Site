import { Link } from "wouter";
import { PostSummary } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Badge } from "./Badge";
import { Calendar, Clock, Eye, MessageSquare } from "lucide-react";

export function PostCard({ post }: { post: PostSummary }) {
  const isCX = post.category === "cx";
  
  return (
    <Link href={`/posts/${post.slug}`}>
      <div className="glass-panel-interactive rounded-3xl overflow-hidden h-full flex flex-col group cursor-pointer">
        {post.coverImageUrl && (
          <div className="relative h-48 w-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <img 
              src={post.coverImageUrl} 
              alt={post.title} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute top-4 left-4 z-20">
              <Badge variant={isCX ? "cx" : "ie"}>
                {isCX ? "CX / Contact Center" : "Intelligent Enterprise"}
              </Badge>
            </div>
          </div>
        )}
        
        <div className="p-6 flex flex-col flex-1">
          {!post.coverImageUrl && (
            <div className="mb-4">
               <Badge variant={isCX ? "cx" : "ie"}>
                {isCX ? "CX / Contact Center" : "Intelligent Enterprise"}
              </Badge>
            </div>
          )}
          
          <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          
          <p className="text-white/60 text-sm mb-6 line-clamp-3 flex-1">
            {post.excerpt || "Read more about this topic..."}
          </p>
          
          <div className="flex items-center justify-between text-xs text-white/40 pt-4 border-t border-white/5">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {format(new Date(post.createdAt), "MMM d, yyyy")}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTimeMinutes || 5} min
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {post.viewCount}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5" /> {post.commentCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
