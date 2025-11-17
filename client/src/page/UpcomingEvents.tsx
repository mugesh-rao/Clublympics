import { useEffect, useState } from 'react';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import eventService, { Event } from '../services/firebase/eventService';

const CACHE_KEY = 'clublympics_upcoming_events_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CachedEvents {
  data: Event[];
  timestamp: number;
}

const hasSessionStorage = (): boolean =>
  typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';

const getCachedEvents = (): Event[] | null => {
  if (!hasSessionStorage()) return null;
  
  try {
    const cached = window.sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const parsed: CachedEvents = JSON.parse(cached);
    const now = Date.now();
    
    if (now - parsed.timestamp < CACHE_DURATION) {
      return parsed.data;
    }
    
    window.sessionStorage.removeItem(CACHE_KEY);
    return null;
  } catch (error) {
    console.error('Error reading events cache:', error);
    return null;
  }
};

const setCachedEvents = (events: Event[]): void => {
  if (!hasSessionStorage()) return;
  
  try {
    const cache: CachedEvents = {
      data: events,
      timestamp: Date.now(),
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error('Error caching events:', error);
  }
};

const formatDate = (dateString: string): string => {
  if (!dateString) return 'TBA';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'TBA';
    
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'TBA';
  }
};

const formatRegistrationDeadline = (dateString: string): string => {
  if (!dateString) return 'TBA';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'TBA';
    
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'TBA';
  }
};

const getEventStatus = (event: Event): 'open' | 'upcoming' | 'closed' => {
  if (event.status !== 'Active') return 'closed';
  
  const now = new Date();
  const regOpen = event.registrationOpen ? new Date(event.registrationOpen) : null;
  const regClose = event.registrationClose ? new Date(event.registrationClose) : null;
  const eventDate = event.date ? new Date(event.date) : null;
  
  if (regOpen && now < regOpen) return 'upcoming';
  if (regClose && now > regClose) return 'closed';
  if (eventDate && now > eventDate) return 'closed';
  
  return 'open';
};

const getDefaultImage = (): string => {
  return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2070&q=80';
};

const UpcomingEvents = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchEvents = async () => {
            // Check cache first
            const cached = getCachedEvents();
            if (cached) {
                setEvents(cached);
                setLoading(false);
                return;
            }

            // Fetch from Firebase
            try {
                setLoading(true);
                // Get Active and Draft events (upcoming events)
                const allEvents = await eventService.listEvents({ status: 'Active' });
                
                // Sort by date (upcoming first)
                const sortedEvents = allEvents.sort((a, b) => {
                    const dateA = a.date ? new Date(a.date).getTime() : 0;
                    const dateB = b.date ? new Date(b.date).getTime() : 0;
                    return dateA - dateB;
                });
                
                setEvents(sortedEvents);
                setCachedEvents(sortedEvents);
            } catch (error) {
                console.error('Error fetching events:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'open':
                return <Badge className="bg-orange-400 text-black px-4 py-2 rounded-[25px] font-bold text-sm tracking-wide">Registration Open</Badge>;
            case 'upcoming':
                return <Badge className="border border-orange-400 text-orange-400 px-4 py-2 rounded-[25px] font-medium text-sm tracking-wide">Coming Soon</Badge>;
            case 'invitation':
                return <Badge className="border border-gray-500 text-gray-500 px-4 py-2 rounded-[25px] font-medium text-sm tracking-wide">Invitation Only</Badge>;
            default:
                return <Badge className="border border-gray-500 text-gray-500 px-4 py-2 rounded-[25px] font-medium text-sm tracking-wide">Closed</Badge>;
        }
    };

    return (
        <div className="bg-black min-h-screen text-white" style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Helvetica Neue, Helvetica, Arial, sans-serif' }}>
            <Navigation />
            
            {/* Hero Section */}
            <section className="container mx-auto px-6 py-20">
                <div className="flex flex-col items-center text-center">
                    <h1 className="text-4xl md:text-5xl font-black tracking-wide mb-6 text-white">
                        UPCOMING EVENTS
                    </h1>
                    <p className="text-base text-gray-400 max-w-[590px] leading-relaxed">
                        Join the ultimate fitness competition. Register for upcoming events in your city 
                        and compete for the national championship.
                    </p>
                </div>
            </section>

            {/* Events List */}
            <section className="w-full py-20 px-6 border-t border-gray-800">
                <div className="container mx-auto">
                    {loading ? (
                        <div className="flex justify-center items-center py-12">
                            <div className="text-gray-400 text-lg">Loading events...</div>
                        </div>
                    ) : events.length === 0 ? (
                        <div className="flex justify-center items-center py-12">
                            <div className="text-gray-400 text-lg">No upcoming events at the moment</div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {events.map((event) => {
                                const eventStatus = getEventStatus(event);
                                const eventImage = event.imageUrl || getDefaultImage();
                                const eventDate = formatDate(event.date);
                                const location = event.venue ? `${event.venue}, ${event.city}` : event.city;
                                const registrationDeadline = formatRegistrationDeadline(event.registrationClose);
                                
                                return (
                                    <Card key={event.id} className="overflow-hidden rounded-3xl border border-gray-800 bg-black hover:border-orange-400 transition-all duration-300">
                                        <div className="h-48 bg-cover bg-center relative overflow-hidden group filter grayscale hover:grayscale-0 transition-all duration-300" style={{ backgroundImage: `url(${eventImage})` }}>
                                            <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-30 transition-all duration-300"></div>
                                        </div>
                                        <CardContent className="p-6 md:p-8">
                                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-4">
                                                <h3 className="text-2xl font-bold text-white">{event.name}</h3>
                                                {getStatusBadge(eventStatus)}
                                            </div>
                                            
                                            <div className="space-y-3 mb-6">
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 mr-3 text-orange-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    <span className="text-gray-400">{eventDate}</span>
                                                </div>
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 mr-3 text-orange-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    <span className="text-gray-400">{location}</span>
                                                </div>
                                                {event.registrationClose && (
                                                    <div className="flex items-center">
                                                        <svg className="w-5 h-5 mr-3 text-orange-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        <span className="text-gray-400">Register by: {registrationDeadline}</span>
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {event.description && (
                                                <p className="text-gray-400 mb-6 leading-relaxed">{event.description}</p>
                                            )}
                                            
                                            <div className="flex flex-col sm:flex-row gap-4">
                                                <Button 
                                                    className={`flex-1 border border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black transition-all duration-300 font-medium tracking-wide px-6 py-3 ${
                                                        eventStatus !== 'open' ? 'opacity-50 cursor-not-allowed' : ''
                                                    }`}
                                                    disabled={eventStatus !== 'open'}
                                                >
                                                    {eventStatus === 'open' ? 'Register Now' : 
                                                     eventStatus === 'upcoming' ? 'Notify Me' : 'Closed'}
                                                </Button>
                                                {event.website && (
                                                    <Button 
                                                        onClick={() => window.open(event.website, '_blank')}
                                                        className="px-6 py-3 border border-gray-500 text-gray-400 hover:border-orange-400 hover:text-orange-400 transition-all duration-300 font-medium tracking-wide"
                                                    >
                                                        Learn More
                                                    </Button>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Registration Info */}
            <section className="w-full py-20 px-6 border-t border-gray-800">
                <div className="container mx-auto">
                    <div className="bg-black rounded-3xl p-8 md:p-12 border border-gray-800">
                        <h2 className="text-3xl font-bold mb-12 text-center text-white">Registration Requirements</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-400 text-black rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-black hover:scale-105 transition-transform duration-300">
                                    18+
                                </div>
                                <h3 className="font-bold mb-2 text-white">Age Requirement</h3>
                                <p className="text-gray-400 leading-relaxed">All participants must be 18 years or older with valid ID proof</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-400 text-black rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-black hover:scale-105 transition-transform duration-300">
                                    ID
                                </div>
                                <h3 className="font-bold mb-2 text-white">Valid Identification</h3>
                                <p className="text-gray-400 leading-relaxed">Government-issued ID required for registration and event check-in</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-400 text-black rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-black hover:scale-105 transition-transform duration-300">
                                    WA
                                </div>
                                <h3 className="font-bold mb-2 text-white">Waiver Form</h3>
                                <p className="text-gray-400 leading-relaxed">Signed waiver and consent form mandatory for all participants</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default UpcomingEvents;