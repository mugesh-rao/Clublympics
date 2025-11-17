import { Calendar, Users, Trophy, Tag } from 'lucide-react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { StatsCard } from '../../components/admin/StatsCard';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';

const AdminDashboard = () => {
  // Mock statistics
  const stats = [
    { title: 'Total Events', value: '24', icon: Calendar, trend: '+3 this month', trendUp: true, color: 'bg-[#144796]' },
    { title: 'Total Athletes', value: '1,847', icon: Users, trend: '+124 this week', trendUp: true, color: 'bg-green-600' },
    { title: 'Total Clubs', value: '58', icon: Trophy, trend: '+5 this month', trendUp: true, color: 'bg-purple-600' },
    { title: 'Active Sponsors', value: '12', icon: Tag, trend: '2 pending', trendUp: false, color: 'bg-orange-500' },
  ];

  // Mock recent registrations
  const recentRegistrations = [
    { name: 'Rahul Sharma', email: 'rahul@example.com', event: 'Delhi Championship', date: '2025-11-03', status: 'Confirmed' },
    { name: 'Priya Patel', email: 'priya@example.com', event: 'Mumbai Circuit', date: '2025-11-03', status: 'Pending' },
    { name: 'Amit Kumar', email: 'amit@example.com', event: 'Bangalore Finals', date: '2025-11-02', status: 'Confirmed' },
    { name: 'Sneha Reddy', email: 'sneha@example.com', event: 'Delhi Championship', date: '2025-11-02', status: 'Confirmed' },
    { name: 'Vikram Singh', email: 'vikram@example.com', event: 'Mumbai Circuit', date: '2025-11-01', status: 'Confirmed' },
  ];

  // Mock upcoming events
  const upcomingEvents = [
    { name: 'Delhi Championship', date: 'Dec 15, 2025', city: 'Delhi', participants: 245, status: 'Open' },
    { name: 'Mumbai Circuit', date: 'Jan 5, 2026', city: 'Mumbai', participants: 310, status: 'Open' },
    { name: 'Bangalore Finals', date: 'Feb 20, 2026', city: 'Bangalore', participants: 422, status: 'Open' },
  ];

  const registrationColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { header: 'Event', accessor: 'event' },
    { header: 'Date', accessor: 'date' },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          value === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {value}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            Dashboard Overview
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Monitor your platform's key metrics and recent activities
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-6">
            <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={() => window.location.href = '/admin/events'}
                className="bg-[#144796] text-white rounded-[20px] h-12"
              >
                Add Event
              </Button>
              <Button 
                onClick={() => window.location.href = '/admin/results'}
                className="bg-green-600 text-white rounded-[20px] h-12"
              >
                Import Results
              </Button>
              <Button 
                onClick={() => window.location.href = '/admin/sponsors'}
                className="bg-purple-600 text-white rounded-[20px] h-12"
              >
                Add Sponsor
              </Button>
              <Button 
                onClick={() => window.location.href = '/admin/winner-banner'}
                className="bg-orange-500 text-white rounded-[20px] h-12"
              >
                Add Winner
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Registrations */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-black text-xl tracking-[-0.32px]">
              Recent Registrations
            </h2>
            <Button 
              variant="outline"
              onClick={() => window.location.href = '/admin/users'}
              className="rounded-[20px]"
            >
              View All
            </Button>
          </div>
          <DataTable
            columns={registrationColumns}
            data={recentRegistrations}
            actions={(row) => (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-[16px] text-xs"
                  onClick={() => alert(`View details for ${row.name}`)}
                >
                  View
                </Button>
              </div>
            )}
          />
        </div>

        {/* Upcoming Events */}
        <div>
          <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  <div className="space-y-2 text-sm">
                    <p className="font-medium text-black tracking-[-0.24px] opacity-60">
                      📅 {event.date}
                    </p>
                    <p className="font-medium text-black tracking-[-0.24px] opacity-60">
                      📍 {event.city}
                    </p>
                    <p className="font-medium text-black tracking-[-0.24px] opacity-60">
                      👥 {event.participants} registered
                    </p>
                  </div>
                  <Button
                    className="w-full mt-4 bg-black text-white rounded-[20px] h-10"
                    onClick={() => alert(`Manage ${event.name}`)}
                  >
                    Manage Event
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
