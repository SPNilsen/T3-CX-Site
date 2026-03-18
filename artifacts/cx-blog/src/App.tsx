import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { AppLayout } from "@/components/layout/AppLayout";

// Pages
import Home from "@/pages/home";
import PostList from "@/pages/post-list";
import PostDetail from "@/pages/post-detail";
import About from "@/pages/about";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Dashboard from "@/pages/dashboard";
import ProfileEdit from "@/pages/profile-edit";
import Admin from "@/pages/admin";
import PostEditor from "@/pages/post-editor";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <AppLayout>
      <Switch>
        {/* Public */}
        <Route path="/" component={Home} />
        <Route path="/posts" component={PostList} />
        <Route path="/posts/:slug" component={PostDetail} />
        <Route path="/about" component={About} />
        
        {/* Auth */}
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        
        {/* Protected */}
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/profile/edit" component={ProfileEdit} />
        <Route path="/admin" component={Admin} />
        <Route path="/posts/new" component={PostEditor} />
        <Route path="/posts/:id/edit" component={PostEditor} />
        
        {/* 404 */}
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
