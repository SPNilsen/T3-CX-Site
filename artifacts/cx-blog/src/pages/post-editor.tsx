import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreatePost, useGetPostById, useUpdatePost } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { getAuthReq } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

const postSchema = z.object({
  title: z.string().min(5, "Title too short"),
  excerpt: z.string().optional(),
  content: z.string().min(20, "Content must be at least 20 characters"),
  coverImageUrl: z.string().url().optional().or(z.literal("")),
  category: z.enum(["cx", "intelligent-enterprise"]),
  tags: z.string().optional(),
  status: z.enum(["draft", "published"])
});

type PostForm = z.infer<typeof postSchema>;

export default function PostEditor() {
  const { id } = useParams<{ id?: string }>();
  const isEditing = !!id;
  
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: postToEdit, isLoading: loadingPost } = useGetPostById(Number(id), {
    request: getAuthReq(),
    query: { enabled: isEditing }
  });

  const { mutate: createPost, isPending: creating } = useCreatePost({ request: getAuthReq() });
  const { mutate: updatePost, isPending: updating } = useUpdatePost({ request: getAuthReq() });

  const form = useForm<PostForm>({
    resolver: zodResolver(postSchema),
    values: postToEdit ? {
      title: postToEdit.title,
      excerpt: postToEdit.excerpt || "",
      content: postToEdit.content,
      coverImageUrl: postToEdit.coverImageUrl || "",
      category: postToEdit.category as any,
      tags: postToEdit.tags?.join(", ") || "",
      status: postToEdit.status as any
    } : {
      title: "",
      excerpt: "",
      content: "",
      coverImageUrl: "",
      category: "cx",
      tags: "",
      status: "draft"
    }
  });

  if (user?.role !== "admin" && user?.role !== "author") {
    setLocation("/dashboard");
    return null;
  }

  if (isEditing && loadingPost) return <LoadingScreen />;

  const onSubmit = (data: PostForm) => {
    const payload = {
      ...data,
      coverImageUrl: data.coverImageUrl || undefined,
      tags: data.tags ? data.tags.split(",").map(t => t.trim()).filter(Boolean) : undefined
    };

    if (isEditing && id) {
      updatePost({ id: Number(id), data: payload as any }, {
        onSuccess: () => {
          toast({ title: "Success", description: "Post updated successfully" });
          setLocation("/dashboard");
        }
      });
    } else {
      createPost({ data: payload as any }, {
        onSuccess: () => {
          toast({ title: "Success", description: "Post created successfully" });
          setLocation("/dashboard");
        }
      });
    }
  };

  const isPending = creating || updating;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 w-full">
      <button 
        onClick={() => setLocation("/dashboard")}
        className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="glass-panel p-8 sm:p-12 rounded-[2.5rem]">
        <h1 className="text-3xl font-display font-bold text-white mb-8">
          {isEditing ? "Edit Article" : "Write New Article"}
        </h1>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Title</label>
            <input 
              {...form.register("title")}
              className="w-full glass-input px-4 py-3 rounded-xl text-lg font-medium"
              placeholder="A compelling title..."
            />
            {form.formState.errors.title && <p className="text-destructive text-sm">{form.formState.errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Category</label>
              <select 
                {...form.register("category")}
                className="w-full glass-input px-4 py-3 rounded-xl appearance-none"
              >
                <option value="cx" className="bg-slate-900 text-white">CX / Contact Center</option>
                <option value="intelligent-enterprise" className="bg-slate-900 text-white">Intelligent Enterprise</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Status</label>
              <select 
                {...form.register("status")}
                className="w-full glass-input px-4 py-3 rounded-xl appearance-none"
              >
                <option value="draft" className="bg-slate-900 text-white">Draft</option>
                <option value="published" className="bg-slate-900 text-white">Published</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Cover Image URL</label>
            <div className="flex relative">
              <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input 
                {...form.register("coverImageUrl")}
                className="w-full glass-input pl-12 pr-4 py-3 rounded-xl"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Excerpt (Short Summary)</label>
            <textarea 
              {...form.register("excerpt")}
              className="w-full glass-input px-4 py-3 rounded-xl min-h-[100px] resize-y"
              placeholder="A brief summary for the preview card..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80 flex justify-between">
              <span>Content (Markdown)</span>
            </label>
            <textarea 
              {...form.register("content")}
              className="w-full glass-input px-4 py-4 rounded-xl min-h-[400px] resize-y font-mono text-sm leading-relaxed"
              placeholder="Write your article content here..."
            />
            {form.formState.errors.content && <p className="text-destructive text-sm">{form.formState.errors.content.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Tags (comma separated)</label>
            <input 
              {...form.register("tags")}
              className="w-full glass-input px-4 py-3 rounded-xl"
              placeholder="ai, webex, collaboration"
            />
          </div>

          <div className="pt-6 flex justify-end gap-4 border-t border-white/10">
            <button 
              type="button"
              onClick={() => setLocation("/dashboard")}
              className="glass-button px-6 py-3 rounded-xl"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isPending}
              className="glass-button-primary px-8 py-3 rounded-xl flex items-center justify-center min-w-[140px]"
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (isEditing ? "Save Changes" : "Create Post")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
