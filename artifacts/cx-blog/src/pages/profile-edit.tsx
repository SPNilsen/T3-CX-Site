import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useUpdateUserProfile, useUpdateUserPassword } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { getAuthReq } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const profileSchema = z.object({
  displayName: z.string().min(2, "Display name is required"),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  bio: z.string().optional(),
  avatarUrl: z.string().url("Must be a valid URL").optional().or(z.literal(""))
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Required"),
  newPassword: z.string().min(6, "Must be at least 6 characters")
});

export default function ProfileEdit() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  
  const { mutate: updateProfile, isPending: updatingProfile } = useUpdateUserProfile({ request: getAuthReq() });
  const { mutate: updatePassword, isPending: updatingPassword } = useUpdateUserPassword({ request: getAuthReq() });

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    values: user ? {
      displayName: user.displayName,
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      bio: user.bio || "",
      avatarUrl: user.avatarUrl || ""
    } : undefined
  });

  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema)
  });

  if (!user) return null;

  const onProfileSubmit = (data: z.infer<typeof profileSchema>) => {
    updateProfile({ id: user.id, data }, {
      onSuccess: (updated) => {
        updateUser(updated);
        toast({ title: "Profile Updated", description: "Your details have been saved." });
      },
      onError: () => toast({ title: "Error", description: "Failed to update profile", variant: "destructive" })
    });
  };

  const onPasswordSubmit = (data: z.infer<typeof passwordSchema>) => {
    updatePassword({ id: user.id, data }, {
      onSuccess: () => {
        passwordForm.reset();
        toast({ title: "Password Updated", description: "Your password has been changed." });
      },
      onError: (err: any) => toast({ title: "Error", description: err.message || "Failed to update password", variant: "destructive" })
    });
  };

  return (
    <div className="p-6 md:p-10 w-full max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Profile Settings</h1>
        <p className="text-white/60">Manage your public persona and account security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Info */}
        <div className="glass-panel p-8 rounded-3xl h-fit">
          <h2 className="text-xl font-display font-bold text-white mb-6 border-b border-white/10 pb-4">Personal Information</h2>
          <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Display Name</label>
              <input {...profileForm.register("displayName")} className="w-full glass-input px-4 py-3 rounded-xl" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">First Name</label>
                <input {...profileForm.register("firstName")} className="w-full glass-input px-4 py-3 rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Last Name</label>
                <input {...profileForm.register("lastName")} className="w-full glass-input px-4 py-3 rounded-xl" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Avatar URL</label>
              <input {...profileForm.register("avatarUrl")} className="w-full glass-input px-4 py-3 rounded-xl" placeholder="https://..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Bio</label>
              <textarea {...profileForm.register("bio")} className="w-full glass-input px-4 py-3 rounded-xl min-h-[100px]" placeholder="Tell us about yourself..." />
            </div>

            <button type="submit" disabled={updatingProfile} className="w-full glass-button-primary py-3 rounded-xl mt-4 flex justify-center items-center">
              {updatingProfile ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Profile"}
            </button>
          </form>
        </div>

        {/* Security */}
        <div className="glass-panel p-8 rounded-3xl h-fit">
          <h2 className="text-xl font-display font-bold text-white mb-6 border-b border-white/10 pb-4">Security</h2>
          <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Current Password</label>
              <input type="password" {...passwordForm.register("currentPassword")} className="w-full glass-input px-4 py-3 rounded-xl" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">New Password</label>
              <input type="password" {...passwordForm.register("newPassword")} className="w-full glass-input px-4 py-3 rounded-xl" />
            </div>

            <button type="submit" disabled={updatingPassword} className="w-full glass-button py-3 rounded-xl mt-4 flex justify-center items-center">
              {updatingPassword ? <Loader2 className="w-5 h-5 animate-spin" /> : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
