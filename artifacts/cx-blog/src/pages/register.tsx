import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRegister } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  displayName: z.string().min(2, "Display name is required"),
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function Register() {
  const [, setLocation] = useLocation();
  const { login: setAuth } = useAuth();
  const { toast } = useToast();
  
  const { mutate: register, isPending } = useRegister();
  
  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = (data: RegisterForm) => {
    register({ data }, {
      onSuccess: (res) => {
        setAuth(res.token, res.user);
        toast({ title: "Welcome!", description: "Your account has been created." });
        setLocation("/dashboard");
      },
      onError: (err: any) => {
        toast({ 
          title: "Registration failed", 
          description: err?.message || "Could not create account", 
          variant: "destructive" 
        });
      }
    });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 min-h-[calc(100vh-5rem)]">
      <div className="w-full max-w-md glass-panel p-8 sm:p-10 rounded-[2rem] relative overflow-hidden">
        <div className="absolute bottom-[-50%] right-[-50%] w-full h-full bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-display font-bold text-white mb-2">Join CX Hub</h1>
            <p className="text-white/60">Become a member to engage with content</p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80 ml-1">Display Name</label>
              <input 
                {...form.register("displayName")}
                type="text" 
                className="w-full glass-input px-4 py-3 rounded-xl"
                placeholder="How you appear on the site"
              />
              {form.formState.errors.displayName && (
                <p className="text-destructive text-sm mt-1">{form.formState.errors.displayName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80 ml-1">Email Address</label>
              <input 
                {...form.register("email")}
                type="email" 
                className="w-full glass-input px-4 py-3 rounded-xl"
                placeholder="name@example.com"
              />
              {form.formState.errors.email && (
                <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80 ml-1">Password</label>
              <input 
                {...form.register("password")}
                type="password" 
                className="w-full glass-input px-4 py-3 rounded-xl"
                placeholder="••••••••"
              />
              {form.formState.errors.password && (
                <p className="text-destructive text-sm mt-1">{form.formState.errors.password.message}</p>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isPending}
              className="w-full glass-button-primary py-4 rounded-xl text-lg mt-6 flex justify-center items-center"
            >
              {isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Create Account"}
            </button>
          </form>

          <p className="text-center text-white/60 mt-8">
            Already have an account? <Link href="/login" className="text-accent hover:text-accent/80 font-medium">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
