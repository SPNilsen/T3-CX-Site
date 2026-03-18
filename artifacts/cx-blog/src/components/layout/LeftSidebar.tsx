import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Settings, 
  ShieldAlert, 
  PenTool,
  LogOut,
  ChevronRight
} from "lucide-react";

export function LeftSidebar() {
  const { user, logout } = useAuth();
  const [location] = useLocation();

  if (!user) return null;

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "author", "member"] },
    { href: "/posts/new", label: "Write Post", icon: PenTool, roles: ["admin", "author"] },
    { href: "/profile/edit", label: "Profile Settings", icon: Settings, roles: ["admin", "author", "member"] },
    { href: "/admin", label: "Admin Panel", icon: ShieldAlert, roles: ["admin"] },
  ];

  const visibleLinks = links.filter(link => link.roles.includes(user.role));

  return (
    <aside className="w-72 hidden lg:flex flex-col h-[calc(100vh-5rem)] sticky top-20 border-r border-white/5 bg-black/20 backdrop-blur-3xl overflow-y-auto">
      <div className="p-6">
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
          Personal Menu
        </h3>
        <nav className="space-y-2">
          {visibleLinks.map((link) => {
            const isActive = location === link.href || (link.href !== "/dashboard" && location.startsWith(link.href));
            const Icon = link.icon;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 group",
                  isActive 
                    ? "bg-primary/10 border border-primary/20 text-primary shadow-[inset_0_0_20px_rgba(56,189,248,0.1)]" 
                    : "text-white/60 hover:bg-white/5 hover:text-white border border-transparent"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                  <span className="font-medium">{link.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-white/5">
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-white/50 hover:text-destructive hover:bg-destructive/10 border border-transparent hover:border-destructive/20 transition-all duration-300 group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Sign out</span>
        </button>
      </div>
    </aside>
  );
}
