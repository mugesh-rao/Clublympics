import { useEffect, useState } from 'react';
import { MapPin, Calendar, Users, Zap, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import eventService, { Event } from '../../services/firebase/eventService';

const CACHE_KEY = 'clublympics_events_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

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
    
    // Check if cache is still valid
    if (now - parsed.timestamp < CACHE_DURATION) {
      return parsed.data;
    }
    
    // Cache expired, remove it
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
  if (!dateString) return 'Coming Soon';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Coming Soon';
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Coming Soon';
  }
};

const canRegister = (event: Event): boolean => {
  // Can register if status is Active and registration is open
  if (event.status !== 'Active') return false;
  
  const now = new Date();
  const regOpen = event.registrationOpen ? new Date(event.registrationOpen) : null;
  const regClose = event.registrationClose ? new Date(event.registrationClose) : null;
  
  if (regOpen && now < regOpen) return false;
  if (regClose && now > regClose) return false;
  
  return true;
};

const getDefaultImage = (): string => {
  return 'https://plus.unsplash.com/premium_photo-1669021454415-1e4d4d55af33?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFuJTIwcnVubmluZ3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000';
};

export const DiscoverEventsSection: React.FC = () => {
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
        // Get Active events (upcoming/current events)
        const allEvents = await eventService.listEvents({ status: 'Active' });
        
        // Sort by date (upcoming first)
        const sortedEvents = allEvents.sort((a, b) => {
          const dateA = a.date ? new Date(a.date).getTime() : 0;
          const dateB = b.date ? new Date(b.date).getTime() : 0;
          return dateA - dateB;
        });
        
        // Limit to 6 events for display
        const displayEvents = sortedEvents.slice(0, 6);
        
        setEvents(displayEvents);
        setCachedEvents(displayEvents);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="w-full py-16 md:py-24 relative bg-black">
      <div className="container mx-auto px-6">
       {/* Premium Header */}
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            <span className="font-medium text-orange-400 text-sm tracking-wide">Upcoming Events</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-white mb-4">
            Discover <span className="text-orange-400">Clublympics</span> Events
          </h2>
          <p className="mt-4 text-gray-400 text-base md:text-lg max-w-3xl mx-auto font-medium tracking-wide leading-relaxed">
            Join the most exciting hybrid fitness competitions across India. Register to compete, cheer, or volunteer.
          </p>
        </header>

    

        {/* Premium Event Cards */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-400 text-lg">Loading events...</div>
          </div>
        ) : events.length === 0 ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-400 text-lg">No upcoming events at the moment</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => {
              const eventCanRegister = canRegister(event);
              const eventImage = event.imageUrl || getDefaultImage();
              const eventDate = formatDate(event.date);
              const location = event.venue ? `${event.venue}, ${event.city}` : event.city;
              
              return (
                <Card key={event.id} className="bg-black border border-gray-800 overflow-hidden hover:border-orange-400 transition-all group">
                  <CardContent className="p-0">
                    <div 
                      className="relative w-full h-56 bg-cover bg-center overflow-hidden filter grayscale hover:grayscale-0 transition-all duration-300" 
                      style={{ backgroundImage: `url(${eventImage})` }}
                    >
                      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all"></div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="font-bold text-white text-xl tracking-wide leading-tight">{event.name}</h3>
                      <div className="flex items-center text-gray-400 text-sm gap-2">
                        <MapPin size={18} className="flex-shrink-0 text-orange-400" />
                        <span className="font-medium tracking-wide">{location}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-400">
                          <Calendar size={18} className="flex-shrink-0 text-orange-400" />
                          <span className="font-medium tracking-wide">{eventDate}</span>
                        </div>
                        {event.currentParticipants > 0 && (
                          <div className="flex items-center gap-2 text-gray-400">
                            <Users size={18} className="flex-shrink-0 text-orange-400" />
                            <span className="font-medium tracking-wide">{event.currentParticipants}</span>
                          </div>
                        )}
                      </div>
                      <div className="pt-2">
                        <span className="inline-block px-4 py-2 bg-orange-400/10 border border-orange-400/20">
                          <span className="font-semibold text-orange-400 text-sm tracking-wide">
                            {event.category}
                          </span>
                        </span>
                      </div>
                      <Button 
                        className={`w-full mt-4 h-12 flex items-center justify-center gap-2 transition-all duration-300 ${
                          eventCanRegister 
                            ? 'bg-orange-400 text-black hover:bg-orange-300 group-hover:scale-105' 
                            : 'bg-gray-800 text-gray-400 border border-gray-700 cursor-not-allowed'
                        }`}
                        disabled={!eventCanRegister}
                      >
                        {eventCanRegister ? (
                          <>
                            <Zap size={18} />
                            <span className="font-semibold text-base tracking-wide">Register Now</span>
                          </>
                        ) : (
                          <span className="font-semibold text-base tracking-wide">Coming Soon</span>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

