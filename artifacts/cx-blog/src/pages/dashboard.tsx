import { useAuth } from "@/hooks/use-auth";
import { useGetUserStats } from "@workspace/api-client-react";
import { getAuthReq } from "@/lib/utils";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Eye, FileText, MousePointerClick, MessageSquare, ArrowUpRight } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { Link } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  
  const { data: stats, isLoading } = useGetUserStats(user?.id || 0, {
    request: getAuthReq(),
    query: { enabled: !!user?.id }
  });

  if (!user) return null;
  if (isLoading) return <LoadingScreen />;

  const isAuthorOrAdmin = user.role === "admin" || user.role === "author";

  // Mock data for chart if none exists
  const chartData = [
    { name: 'Mon', views: 400 },
    { name: 'Tue', views: 300 },
    { name: 'Wed', views: 550 },
    { name: 'Thu', views: 450 },
    { name: 'Fri', views: 700 },
    { name: 'Sat', views: 600 },
    { name: 'Sun', views: 800 },
  ];

  const StatCard = ({ title, value, icon: Icon, trend }: any) => (
    <div className="glass-panel p-6 rounded-3xl relative overflow-hidden group">
      <div className="absolute top-[-20%] right-[-10%] w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="p-3 bg-white/5 rounded-xl border border-white/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
            <ArrowUpRight className="w-3 h-3" /> {trend}
          </span>
        )}
      </div>
      <div className="relative z-10">
        <h3 className="text-white/60 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-display font-bold text-white">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="p-6 md:p-10 w-full max-w-6xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Welcome back, {user.displayName}</h1>
          <p className="text-white/60">Here's what's happening with your account today.</p>
        </div>
        {isAuthorOrAdmin && (
          <Link href="/posts/new" className="glass-button-primary px-6 py-3 rounded-xl hidden sm:block">
            Write New Post
          </Link>
        )}
      </div>

      {isAuthorOrAdmin ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Views" value={stats?.totalViews || 0} icon={Eye} trend="+12%" />
            <StatCard title="Published Posts" value={stats?.totalPosts || 0} icon={FileText} />
            <StatCard title="Engagement Clicks" value={stats?.totalClicks || 0} icon={MousePointerClick} />
            <StatCard title="Total Comments" value={stats?.totalComments || 0} icon={MessageSquare} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 glass-panel p-6 md:p-8 rounded-3xl">
              <h3 className="text-xl font-display font-bold text-white mb-6">Audience Overview</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="views" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8 rounded-3xl flex flex-col">
              <h3 className="text-xl font-display font-bold text-white mb-6">Top Performing</h3>
              <div className="flex-1 space-y-4">
                {stats?.topPosts?.slice(0, 4).map((post, i) => (
                  <Link key={post.id} href={`/posts/${post.slug}`}>
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                      <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-display font-bold text-primary shrink-0">
                        #{i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-white line-clamp-1 group-hover:text-primary transition-colors">{post.title}</h4>
                        <p className="text-xs text-white/50">{post.viewCount} views</p>
                      </div>
                    </div>
                  </Link>
                ))}
                {(!stats?.topPosts || stats.topPosts.length === 0) && (
                  <p className="text-white/50 text-sm text-center py-10">No data available yet.</p>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="glass-panel p-10 rounded-3xl text-center max-w-2xl mx-auto mt-20">
          <div className="w-20 h-20 bg-primary/20 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-4">Member Profile</h2>
          <p className="text-white/60 mb-8">
            You are logged in as a member. You can engage with posts, leave comments, and manage your profile settings.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/posts" className="glass-button-primary px-6 py-3 rounded-xl">Browse Articles</Link>
            <Link href="/profile/edit" className="glass-button px-6 py-3 rounded-xl">Edit Profile</Link>
          </div>
        </div>
      )}
    </div>
  );
}
