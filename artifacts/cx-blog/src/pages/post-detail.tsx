import { useParams } from "wouter";
import { useGetPostBySlug, useListComments, useCreateComment } from "@workspace/api-client-react";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import { Badge } from "@/components/ui/Badge";
import { Calendar, Clock, User as UserIcon, Send, MessageSquare } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";
import { getAuthReq } from "@/lib/utils";

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  
  const { data: post, isLoading, isError } = useGetPostBySlug(slug || "");
  const { data: comments, refetch: refetchComments } = useListComments({ postId: post?.id || 0 }, { query: { enabled: !!post?.id } });
  
  const { mutate: addComment, isPending: isAddingComment } = useCreateComment({ request: getAuthReq() });
  const [commentText, setCommentText] = useState("");

  if (isLoading) return <LoadingScreen />;
  if (isError || !post) return <div className="text-center py-20 text-white/50">Post not found.</div>;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !post.id) return;
    
    addComment({ data: { postId: post.id, content: commentText } }, {
      onSuccess: () => {
        setCommentText("");
        refetchComments();
      }
    });
  };

  return (
    <article className="w-full pb-24">
      {/* Cover Header */}
      <header className="relative w-full min-h-[60vh] flex flex-col justify-end px-4 sm:px-6 lg:px-8 pb-16 pt-32">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {post.coverImageUrl ? (
            <>
              <img src={post.coverImageUrl} alt={post.title} className="w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
          )}
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto w-full text-center">
          <Badge variant={post.category === "cx" ? "cx" : "ie"} className="mb-6 scale-110">
            {post.category === "cx" ? "CX / Contact Center" : "Intelligent Enterprise"}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-white/60 font-medium">
            <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
              <div className="w-8 h-8 rounded-full bg-primary/20 overflow-hidden border border-primary/30">
                {post.author?.avatarUrl ? (
                  <img src={post.author.avatarUrl} alt="Author" className="w-full h-full object-cover" />
                ) : (
                  <UserIcon className="w-full h-full p-1.5 text-primary" />
                )}
              </div>
              <span>{post.author?.displayName || "Anonymous"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              {format(new Date(post.publishedAt || post.createdAt), "MMMM d, yyyy")}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {post.readTimeMinutes || 5} min read
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full">
        <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] -mt-8 relative z-20 prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-2xl">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-8 px-4">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-white/50">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Comments Section */}
        <div className="mt-20 px-4">
          <div className="flex items-center gap-3 mb-8">
            <MessageSquare className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-display font-bold text-white">Discussion ({comments?.length || 0})</h3>
          </div>

          {user ? (
            <form onSubmit={handleCommentSubmit} className="mb-12 glass-panel p-2 rounded-2xl flex items-end gap-2 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
              <textarea 
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Share your thoughts..."
                className="w-full bg-transparent text-white placeholder:text-white/30 resize-none outline-none p-4 min-h-[80px]"
                required
              />
              <button 
                type="submit" 
                disabled={isAddingComment || !commentText.trim()}
                className="glass-button-primary p-4 rounded-xl shrink-0 m-1"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <div className="mb-12 glass-panel p-8 rounded-2xl text-center">
              <p className="text-white/60 mb-4">Join the hub to participate in the discussion.</p>
              <a href="/login" className="glass-button inline-block px-6 py-2 rounded-xl">Log in to Comment</a>
            </div>
          )}

          <div className="space-y-6">
            {comments?.map(comment => (
              <div key={comment.id} className="glass-panel p-6 rounded-2xl border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 overflow-hidden">
                      {comment.author?.avatarUrl ? (
                        <img src={comment.author.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon className="w-full h-full p-2 text-white/50" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{comment.author?.displayName}</h4>
                      <p className="text-xs text-white/40">{format(new Date(comment.createdAt), "MMM d, h:mm a")}</p>
                    </div>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed">{comment.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
