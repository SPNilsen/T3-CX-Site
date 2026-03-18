import { ReactNode } from "react";
import { TopNav } from "./TopNav";
import { LeftSidebar } from "./LeftSidebar";
import { useLocation } from "wouter";
import { useAnalytics } from "@/hooks/use-analytics";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  useAnalytics(); // Initialize tracking

  const isProtectedPath = ["/dashboard", "/profile", "/admin", "/posts/new", "/posts/edit"].some(p => location.startsWith(p));

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30 selection:text-white">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[150px] mix-blend-screen opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[150px] mix-blend-screen opacity-50" />
      </div>

      <TopNav />
      
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {isProtectedPath && <LeftSidebar />}
        <main className="flex-1 w-full flex flex-col min-h-[calc(100vh-5rem)] relative">
          {children}
        </main>
      </div>
    </div>
  );
}
