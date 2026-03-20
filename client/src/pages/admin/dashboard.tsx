import { useAuth } from "@/lib/auth-context";
import { useLocalAuth } from "@/lib/local-auth-context";
import { useEffect, useState } from "react";
import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Image, TrendingUp, Activity } from "lucide-react";
import { Link, useLocation } from "wouter";
import { fetchWithAuth } from "@/lib/api-utils";

export default function AdminDashboard() {
  const { user: firebaseUser, loading: firebaseLoading } = useAuth();
  const { user: localUser, loading: localLoading } = useLocalAuth();
  const [, setLocation] = useLocation();
  const [stats, setStats] = useState({ users: 0, artworks: 0, blogPosts: 0, jobs: 0 });
  const [activity, setActivity] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const loading = firebaseLoading || localLoading;
  const user = localUser || firebaseUser;

  useEffect(() => {
    if (!loading && !user) {
      setLocation("/login");
    } else if (!loading && user && localUser?.role !== 'admin') {
      // Redirect non-admin users
      setLocation("/explore");
    }
  }, [loading, user, localUser, setLocation]);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, activityRes] = await Promise.all([
        fetchWithAuth('/api/admin/stats'),
        fetchWithAuth('/api/admin/activity'),
      ]);

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      } else {
        console.error('Stats API error:', statsRes.status, statsRes.statusText);
        if (statsRes.status === 401) {
          setLocation('/login');
        }
      }

      if (activityRes.ok) {
        const activityData = await activityRes.json();
        setActivity(activityData);
      } else {
        console.error('Activity API error:', activityRes.status, activityRes.statusText);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoadingData(false);
    }
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-3.5rem)]">
          <div className="text-white">Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const statsData = [
    { title: "Total Users", value: stats.users.toString(), icon: Users, change: "+12%", color: "blue" },
    { title: "Posts", value: stats.artworks.toString(), icon: Image, change: "+8%", color: "purple" },
  ];

  const quickActions = [
    { title: "Manage Users", description: "View and manage user accounts", href: "/admin/users", icon: Users },
    { title: "Manage Posts", description: "Add, edit, or remove posts", href: "/admin/artworks", icon: Image },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-zinc-400">Welcome back, {localUser?.displayName || localUser?.username || firebaseUser?.displayName || user?.email}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {statsData.map((stat, index) => (
            <Card key={index} className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-green-400 mt-1">{stat.change} from last month</p>
                  </div>
                  <div className={`h-12 w-12 rounded-full bg-${stat.color}-500/20 flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}-400`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.href}>
                <Card className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer h-full">
                  <CardHeader>
                    <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-3">
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-white text-lg">{action.title}</CardTitle>
                    <CardDescription className="text-zinc-400">
                      {action.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white">Recent Activity</CardTitle>
                <CardDescription className="text-zinc-400">
                  Latest actions in your dashboard
                </CardDescription>
              </div>
              <Activity className="h-5 w-5 text-zinc-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activity.length > 0 ? activity.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0">
                  <div>
                    <p className="text-sm text-white font-medium">{item.action}</p>
                    <p className="text-xs text-zinc-400">{item.user}</p>
                  </div>
                  <span className="text-xs text-zinc-500">
                    {new Date(item.time).toLocaleString()}
                  </span>
                </div>
              )) : (
                <p className="text-zinc-400 text-center py-4">No recent activity</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
