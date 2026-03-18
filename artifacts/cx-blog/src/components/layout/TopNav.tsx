import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Menu, X, LogOut, LayoutDashboard, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function TopNav() {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/posts", label: "Articles" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-x-0 border-t-0 rounded-none bg-background/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/30 group-hover:border-primary/60 transition-colors">
                <div className="absolute inset-0 bg-primary/20 blur-md rounded-xl" />
                <img 
                  src={`${import.meta.env.BASE_URL}images/logo.png`} 
                  alt="CX Hub Logo" 
                  className="w-6 h-6 object-contain relative z-10" 
                />
              </div>
              <span className="font-display font-bold text-xl text-gradient hidden sm:block tracking-wide">
                CX Intelligence
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                    location === link.href 
                      ? "bg-white/10 text-white shadow-inner" 
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth/Profile Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center overflow-hidden group-hover:border-primary/60 transition-colors">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt={user.displayName} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <span className="text-sm font-medium">{user.displayName}</span>
                </Link>
                <button 
                  onClick={logout}
                  className="glass-button p-2 rounded-xl text-white/60 hover:text-destructive hover:border-destructive/50"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                  Log in
                </Link>
                <Link href="/register" className="glass-button-primary px-5 py-2.5 rounded-xl text-sm shadow-lg">
                  Join Hub
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white/70 hover:text-white p-2 rounded-xl glass-panel-interactive"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-x-0 border-b-0 rounded-none">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "block px-3 py-2 rounded-xl text-base font-medium",
                  location === link.href 
                    ? "bg-primary/20 text-primary border border-primary/20" 
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="h-px bg-white/10 my-4" />
            
            {user ? (
              <>
                <Link 
                  href="/dashboard" 
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-base font-medium text-white/70 hover:bg-white/5 hover:text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LayoutDashboard className="w-5 h-5" />
                  Dashboard
                </Link>
                <button 
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-base font-medium text-destructive/80 hover:bg-destructive/10 hover:text-destructive text-left"
                >
                  <LogOut className="w-5 h-5" />
                  Sign out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 px-3 pt-2">
                <Link href="/login" className="glass-button w-full text-center py-3 rounded-xl" onClick={() => setMobileMenuOpen(false)}>
                  Log in
                </Link>
                <Link href="/register" className="glass-button-primary w-full text-center py-3 rounded-xl" onClick={() => setMobileMenuOpen(false)}>
                  Join Hub
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
