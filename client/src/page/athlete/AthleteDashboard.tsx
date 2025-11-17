import { useEffect, useState } from 'react';
import { Calendar, Trophy, Award, Users, User, MapPin } from 'lucide-react';
import { AthleteLayout } from '../../components/Layout/AthleteLayout';
import { StatsCard } from '../../components/admin/StatsCard';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../../components/ui/toaster';

const AthleteDashboard = () => {
  const { athlete } = useAuth();
  const [stats, setStats] = useState([
    { title: 'Registered Events', value: '0', icon: Calendar, trend: 'Loading...', trendUp: true, color: 'bg-[#144796]' },
    { title: 'Completed Events', value: '0', icon: Trophy, trend: 'Loading...', trendUp: false, color: 'bg-green-600' },
    { title: 'Best Time', value: '--:--', icon: Award, trend: 'No results yet', trendUp: true, color: 'bg-purple-600' },
    { title: 'Club Rank', value: '--', icon: Users, trend: 'No club assigned', trendUp: true, color: 'bg-orange-500' },
  ]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [recentResults, setRecentResults] = useState<any[]>([]);
  const [certificateCount, setCertificateCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (athlete) {
      loadDashboardData();
    }
  }, [athlete]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // TODO: Implement actual API calls when backend endpoints are ready
      // For now, using mock data structure that can be replaced with API calls
      
      // Mock data - replace with actual API calls:
      // const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000';
      // const response = await fetch(`${API_URL}/api/athlete/${athlete.id}/dashboard`);
      // const data = await response.json();
      
      setStats([
        { title: 'Registered Events', value: '3', icon: Calendar, trend: '+1 this month', trendUp: true, color: 'bg-[#144796]' },
        { title: 'Completed Events', value: '2', icon: Trophy, trend: '1 pending results', trendUp: false, color: 'bg-green-600' },
        { title: 'Best Time', value: '46:32', icon: Award, trend: 'Personal best', trendUp: true, color: 'bg-purple-600' },
        { title: 'Club Rank', value: '#3', icon: Users, trend: 'In team', trendUp: true, color: 'bg-orange-500' },
      ]);
      
      setUpcomingEvents([
        { name: 'Delhi Championship', date: 'Dec 15, 2025', city: 'Delhi', status: 'Registered' },
        { name: 'Mumbai Circuit', date: 'Jan 5, 2026', city: 'Mumbai', status: 'Registered' },
      ]);
      
      setRecentResults([
        { event: 'Bangalore Qualifier', date: 'Sep 10, 2025', time: '46:32', rank: '12/150' },
        { event: 'Delhi Practice Run', date: 'Aug 5, 2025', time: '48:15', rank: '25/200' },
      ]);
      
      setCertificateCount(2);
    } catch (error: any) {
      console.error('Dashboard load error:', error);
      toast.error('Failed to Load', 'Could not load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AthleteLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <Card className="bg-gradient-to-r from-[#144796] to-[#1a5fb8] text-white rounded-3xl border-0">
          <CardContent className="p-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="font-medium text-3xl tracking-[-0.80px] mb-2">
                  Welcome back, {athlete?.name || 'Athlete'}!
                </h1>
                <p className="font-medium text-lg tracking-[-0.28px] opacity-90">
                  {athlete?.city || 'India'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-black text-xl tracking-[-0.32px]">
              Upcoming Events
            </h2>
            <Button
              onClick={() => window.location.href = '/athlete/events'}
              variant="outline"
              className="rounded-[20px]"
            >
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-black text-lg tracking-[-0.28px]">
                      {event.name}
                    </h3>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {event.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <p className="font-medium text-black tracking-[-0.24px] opacity-60">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      {event.date}
                    </p>
                    <p className="font-medium text-black tracking-[-0.24px] opacity-60">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      {event.city}
                    </p>
                  </div>
                  <Button
                    className="w-full bg-[#144796] text-white rounded-[20px] h-10"
                    onClick={() => alert(`View details for ${event.name}`)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Results */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-black text-xl tracking-[-0.32px]">
              Recent Results
            </h2>
            <Button
              onClick={() => window.location.href = '/athlete/results'}
              variant="outline"
              className="rounded-[20px]"
            >
              View All
            </Button>
          </div>
          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between py-4 border-b border-solid border-[#e8e8e8] last:border-0">
                    <div>
                      <h3 className="font-medium text-black text-base tracking-[-0.28px]">
                        {result.event}
                      </h3>
                      <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60">
                        {result.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-black text-lg tracking-[-0.28px]">
                        {result.time}
                      </p>
                      <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60">
                        Rank: {result.rank}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certificates */}
        <Card className="bg-[#f9f9f9] rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-2">
                  Certificates
                </h2>
                <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
                  You have {certificateCount} certificate{certificateCount !== 1 ? 's' : ''} available for download
                </p>
              </div>
              <Button
                onClick={() => window.location.href = '/athlete/certificates'}
                className="bg-[#144796] text-white rounded-[20px]"
              >
                View Certificates
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AthleteLayout>
  );
};

export default AthleteDashboard;
