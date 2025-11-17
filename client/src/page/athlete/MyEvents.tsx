import { AthleteLayout } from '../../components/Layout/AthleteLayout';
import { CustomTabs, CustomTabsList, CustomTabsTrigger, CustomTabsContent } from '../../components/ui/CustomTabs';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Calendar, MapPin, X } from 'lucide-react';
import { useState } from 'react';

const MyEvents = () => {
  const [activeTab, setActiveTab] = useState('registered');
  
  const registeredEvents = [
    {
      name: 'Delhi Championship',
      date: 'December 15, 2025',
      time: '10:00 AM',
      location: 'Jawaharlal Nehru Stadium, Delhi',
      category: 'Men',
      status: 'Confirmed',
    },
    {
      name: 'Mumbai Circuit',
      date: 'January 5, 2026',
      time: '9:00 AM',
      location: 'Andheri Sports Complex, Mumbai',
      category: 'Men',
      status: 'Confirmed',
    },
  ];

  const pastEvents = [
    {
      name: 'Bangalore Qualifier',
      date: 'September 10, 2025',
      location: 'Kanteerava Stadium, Bangalore',
      category: 'Men',
      result: 'Completed',
      rank: '12/150',
      time: '46:32',
    },
    {
      name: 'Delhi Practice Run',
      date: 'August 5, 2025',
      location: 'Jawaharlal Nehru Stadium, Delhi',
      category: 'Men',
      result: 'Completed',
      rank: '25/200',
      time: '48:15',
    },
  ];

  const handleUnregister = (eventName: string) => {
    if (window.confirm(`Are you sure you want to unregister from "${eventName}"?`)) {
      alert('Successfully unregistered from the event!');
    }
  };

  return (
    <AthleteLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            My Events
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            View your registered and past events
          </p>
        </div>

        <CustomTabs value={activeTab} onValueChange={setActiveTab}>
          <CustomTabsList className="mb-6">
            <CustomTabsTrigger
              value="registered"
              isActive={activeTab === 'registered'}
              onClick={() => setActiveTab('registered')}
            >
              Registered Events ({registeredEvents.length})
            </CustomTabsTrigger>
            <CustomTabsTrigger
              value="past"
              isActive={activeTab === 'past'}
              onClick={() => setActiveTab('past')}
            >
              Past Events ({pastEvents.length})
            </CustomTabsTrigger>
          </CustomTabsList>

          <CustomTabsContent value="registered" activeValue={activeTab}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {registeredEvents.map((event, index) => (
                <Card key={index} className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-medium text-black text-xl tracking-[-0.32px]">
                        {event.name}
                      </h3>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        {event.status}
                      </span>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <span className="font-medium text-black tracking-[-0.24px]">
                          {event.date} at {event.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-5 h-5 text-gray-400" />
                        <span className="font-medium text-black tracking-[-0.24px]">
                          {event.location}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-medium text-black tracking-[-0.24px]">
                          Category: <span className="text-[#144796]">{event.category}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        className="flex-1 bg-[#144796] text-white rounded-[20px]"
                        onClick={() => alert(`Viewing details for ${event.name}`)}
                      >
                        View Details
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-[20px] text-red-600 hover:text-red-700 border-red-200"
                        onClick={() => handleUnregister(event.name)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CustomTabsContent>

          <CustomTabsContent value="past" activeValue={activeTab}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pastEvents.map((event, index) => (
                <Card key={index} className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-medium text-black text-xl tracking-[-0.32px]">
                        {event.name}
                      </h3>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        {event.result}
                      </span>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <span className="font-medium text-black tracking-[-0.24px]">
                          {event.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-5 h-5 text-gray-400" />
                        <span className="font-medium text-black tracking-[-0.24px]">
                          {event.location}
                        </span>
                      </div>
                      <div className="bg-[#f9f9f9] rounded-2xl p-4 mt-4">
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-1">
                              Time
                            </p>
                            <p className="font-medium text-black text-xl tracking-[-0.32px]">
                              {event.time}
                            </p>
                          </div>
                          <div>
                            <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-1">
                              Rank
                            </p>
                            <p className="font-medium text-black text-xl tracking-[-0.32px]">
                              {event.rank}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-[#144796] text-white rounded-[20px]"
                      onClick={() => window.location.href = '/athlete/results'}
                    >
                      View Full Results
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CustomTabsContent>
        </CustomTabs>
      </div>
    </AthleteLayout>
  );
};

export default MyEvents;
