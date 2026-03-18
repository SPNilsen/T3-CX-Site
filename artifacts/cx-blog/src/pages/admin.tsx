import { useAuth } from "@/hooks/use-auth";
import { useListUsers, useGetSiteAnalytics } from "@workspace/api-client-react";
import { getAuthReq } from "@/lib/utils";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ShieldAlert, Users, Activity, LayoutTemplate } from "lucide-react";
import { Redirect } from "wouter";
import { format } from "date-fns";

export default function Admin() {
  const { user } = useAuth();
  
  const { data: usersData, isLoading: usersLoading } = useListUsers({ limit: 50 }, {
    request: getAuthReq(),
    query: { enabled: user?.role === "admin" }
  });
  
  const { data: analytics, isLoading: analyticsLoading } = useGetSiteAnalytics({ days: 30 }, {
    request: getAuthReq(),
    query: { enabled: user?.role === "admin" }
  });

  if (!user) return null;
  if (user.role !== "admin") return <Redirect to="/dashboard" />;
  if (usersLoading || analyticsLoading) return <LoadingScreen />;

  return (
    <div className="p-6 md:p-10 w-full max-w-6xl mx-auto space-y-10">
      <div className="flex items-center gap-4 mb-2">
        <div className="p-3 bg-destructive/20 rounded-xl border border-destructive/30">
          <ShieldAlert className="w-8 h-8 text-destructive" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold text-white">System Administration</h1>
          <p className="text-white/60">Manage users and monitor platform performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-primary">
          <div className="flex items-center gap-3 text-white/60 mb-2">
            <Users className="w-5 h-5" /> Total Users
          </div>
          <p className="text-3xl font-display font-bold text-white">{usersData?.total || 0}</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-accent">
          <div className="flex items-center gap-3 text-white/60 mb-2">
            <Activity className="w-5 h-5" /> Site Views (30d)
          </div>
          <p className="text-3xl font-display font-bold text-white">{analytics?.totalPageViews || 0}</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-3 text-white/60 mb-2">
            <LayoutTemplate className="w-5 h-5" /> Unique Visitors
          </div>
          <p className="text-3xl font-display font-bold text-white">{analytics?.totalUniqueVisitors || 0}</p>
        </div>
      </div>

      <div className="glass-panel rounded-3xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-white/10 bg-white/5">
          <h2 className="text-xl font-display font-bold text-white">User Management</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/20 text-white/50 text-sm">
                <th className="p-4 pl-8 font-medium">User</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {usersData?.users.map((u) => (
                <tr key={u.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 pl-8">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        {u.avatarUrl ? (
                          <img src={u.avatarUrl} className="w-full h-full object-cover rounded-full" />
                        ) : (
                          <span className="text-xs font-bold">{u.displayName.charAt(0).toUpperCase()}</span>
                        )}
                      </div>
                      <span className="font-medium text-white">{u.displayName}</span>
                    </div>
                  </td>
                  <td className="p-4 text-white/70">{u.email}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      u.role === 'admin' ? 'bg-destructive/20 text-destructive-foreground border-destructive/30' :
                      u.role === 'author' ? 'bg-primary/20 text-primary-foreground border-primary/30' :
                      'bg-white/10 text-white/80 border-white/20'
                    }`}>
                      {u.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-white/50 text-sm">
                    {format(new Date(u.createdAt), "MMM d, yyyy")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
