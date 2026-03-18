import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLogin } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const { login: setAuth } = useAuth();
  const { toast } = useToast();
  
  const { mutate: login, isPending } = useLogin();
  
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data: LoginForm) => {
    login({ data }, {
      onSuccess: (res) => {
        setAuth(res.token, res.user);
        toast({ title: "Welcome back!", description: "Successfully logged in." });
        setLocation("/dashboard");
      },
      onError: (err: any) => {
        toast({ 
          title: "Login failed", 
          description: err?.message || "Invalid credentials", 
          variant: "destructive" 
        });
      }
    });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 min-h-[calc(100vh-5rem)]">
      <div className="w-full max-w-md glass-panel p-8 sm:p-10 rounded-[2rem] relative overflow-hidden">
        <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-display font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-white/60">Log in to access your dashboard</p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
            </div>

            <button 
              type="submit" 
              disabled={isPending}
              className="w-full glass-button-primary py-4 rounded-xl text-lg mt-4 flex justify-center items-center"
            >
              {isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Sign In"}
            </button>
          </form>

          <p className="text-center text-white/60 mt-8">
            Don't have an account? <Link href="/register" className="text-primary hover:text-primary/80 font-medium">Join Hub</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
