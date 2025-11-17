import React, { useState } from 'react';
import { MapPin, Navigation as NavigationIcon, Calendar, Users, Clock, Star } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const Maps = () => {
  const [selectedCity, setSelectedCity] = useState('all');
  
  const cities = [
    { id: 'delhi', name: 'Delhi', lat: 28.6139, lng: 77.2090, events: 12 },
    { id: 'mumbai', name: 'Mumbai', lat: 19.0760, lng: 72.8777, events: 8 },
    { id: 'bangalore', name: 'Bangalore', lat: 12.9716, lng: 77.5946, events: 15 },
  ];

  const venues = [
    {
      id: 1,
      name: 'Delhi City Stadium',
      address: 'Jawaharlal Nehru Stadium, Delhi',
      city: 'delhi',
      lat: 28.6139,
      lng: 77.2090,
      upcomingEvents: 3,
      capacity: '5000+',
      type: 'Stadium',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=800'
    },
    {
      id: 2,
      name: 'Mumbai Sports Complex',
      address: 'Bandra-Worli Sea Link, Mumbai',
      city: 'mumbai',
      lat: 19.0760,
      lng: 72.8777,
      upcomingEvents: 2,
      capacity: '3000+',
      type: 'Complex',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
    },
    {
      id: 3,
      name: 'Bengaluru Sports Arena',
      address: 'Koramangala, Bangalore',
      city: 'bangalore',
      lat: 12.9716,
      lng: 77.5946,
      upcomingEvents: 4,
      capacity: '4000+',
      type: 'Arena',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'
    },
    {
      id: 4,
      name: 'Gurgaon Fitness Park',
      address: 'Sector 29, Gurgaon',
      city: 'delhi',
      lat: 28.4595,
      lng: 77.0266,
      upcomingEvents: 2,
      capacity: '2000+',
      type: 'Park',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800'
    },
    {
      id: 5,
      name: 'Pune Athletic Ground',
      address: 'Shivaji Nagar, Pune',
      city: 'mumbai',
      lat: 18.5204,
      lng: 73.8567,
      upcomingEvents: 1,
      capacity: '1500+',
      type: 'Ground',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=800'
    },
    {
      id: 6,
      name: 'Hyderabad Sports Hub',
      address: 'Gachibowli, Hyderabad',
      city: 'bangalore',
      lat: 17.3850,
      lng: 78.4867,
      upcomingEvents: 3,
      capacity: '3500+',
      type: 'Hub',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
    }
  ];

  const filteredVenues = selectedCity === 'all' 
    ? venues 
    : venues.filter(venue => venue.city === selectedCity);

  return (
    <div className="bg-black min-h-screen text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="w-full py-20 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span className="font-bold text-orange-400 text-sm tracking-wide">Event Locations</span>
            </div>
            <h1 className="font-black text-white text-[42px] md:text-[52px] tracking-tight leading-tight mb-6">
              Competition Maps & Venues
            </h1>
            <p className="font-medium text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
              Find Clublympics events across India's major cities. Explore venues, check capacities, and plan your participation.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="w-full py-16 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map Container */}
            <div className="bg-black border border-gray-800 rounded-3xl overflow-hidden h-[500px] lg:h-[600px] relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl font-medium mb-2">Interactive Map</p>
                  <p className="text-sm opacity-70">Real-time venue locations and event details</p>
                </div>
              </div>
              {/* Map placeholder - in production, integrate with Google Maps or similar */}
              <div className="absolute bottom-4 left-4 right-4 bg-orange-400/10 backdrop-blur-sm rounded-2xl p-4 border border-orange-400/20">
                <div className="flex items-center gap-3">
                  <NavigationIcon className="w-5 h-5 text-orange-400" />
                  <span className="font-medium text-white text-sm">6 venues across 3 cities</span>
                </div>
              </div>
            </div>

            {/* City Stats */}
            <div className="space-y-6">
              <h2 className="font-black text-white text-2xl md:text-3xl tracking-tight mb-6">
                Competition Cities
              </h2>
              {cities.map((city) => (
                <Card key={city.id} className="bg-black border border-gray-800 hover:border-orange-400 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-black text-white text-xl tracking-tight mb-2">{city.name}</h3>
                        <div className="flex items-center gap-4 text-gray-400 text-sm">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-orange-400" />
                            <span>{city.lat.toFixed(2)}°, {city.lng.toFixed(2)}°</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-orange-400" />
                            <span>{city.events} events</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => setSelectedCity(city.id)}
                        variant={selectedCity === city.id ? "default" : "outline"}
                        className="rounded-full bg-orange-400 text-black hover:bg-orange-300 border-orange-400"
                      >
                        View Venues
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Venue Filter */}
      <section className="w-full py-8 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSelectedCity('all')}
              className={`px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all ${
                selectedCity === 'all'
                  ? 'bg-orange-400 text-black'
                  : 'bg-black border-2 border-gray-800 text-white hover:border-orange-400'
              }`}
            >
              All Cities
            </button>
            {cities.map((city) => (
              <button
                key={city.id}
                onClick={() => setSelectedCity(city.id)}
                className={`px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all ${
                  selectedCity === city.id
                    ? 'bg-orange-400 text-black'
                    : 'bg-black border-2 border-gray-800 text-white hover:border-orange-400'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Venues Grid */}
      <section className="w-full py-16 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
              Competition Venues
            </h2>
            <p className="font-medium text-gray-300 text-lg max-w-2xl mx-auto">
              Premium sports facilities hosting Clublympics events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVenues.map((venue) => (
              <Card key={venue.id} className="bg-black border border-gray-800 overflow-hidden hover:border-orange-400 transition-all group">
                <div className="relative w-full h-48 bg-cover bg-center filter grayscale hover:grayscale-0 transition-all duration-300" style={{ backgroundImage: `url(${venue.image})` }}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-orange-400 text-black font-bold">
                      {venue.type}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-black text-white text-xl tracking-tight mb-2">{venue.name}</h3>
                    <div className="flex items-center text-gray-400 text-sm gap-2 mb-3">
                      <MapPin size={16} className="flex-shrink-0 text-orange-400" />
                      <span className="font-medium tracking-wide">{venue.address}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar size={16} className="flex-shrink-0 text-orange-400" />
                      <span className="font-medium tracking-wide">{venue.upcomingEvents} events</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users size={16} className="flex-shrink-0 text-orange-400" />
                      <span className="font-medium tracking-wide">{venue.capacity}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < Math.floor(venue.rating) ? "text-orange-400 fill-orange-400" : "text-gray-600"}
                        />
                      ))}
                    </div>
                    <span className="font-medium text-white text-sm tracking-wide">{venue.rating}</span>
                  </div>

                  <Button className="w-full bg-orange-400 text-black hover:bg-orange-300 rounded-full h-12 flex items-center justify-center gap-2 group-hover:scale-105 transition-all">
                    <NavigationIcon size={18} />
                    <span className="font-black text-base tracking-wide">Get Directions</span>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Map */}
      <section className="w-full py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
              Upcoming Events Map
            </h2>
            <p className="font-medium text-gray-300 text-lg max-w-2xl mx-auto">
              Real-time event locations and schedules
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-black border border-gray-800 rounded-3xl p-8">
              <h3 className="font-black text-white text-xl tracking-tight mb-6">Event Schedule</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                  <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white text-base tracking-tight">Delhi Championship</h4>
                    <p className="font-medium text-gray-300 text-sm tracking-wide">Jan 5, 2026 • Delhi City Stadium</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                  <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white text-base tracking-tight">Mumbai Circuit</h4>
                    <p className="font-medium text-gray-300 text-sm tracking-wide">Feb 12, 2026 • Mumbai Sports Complex</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                  <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white text-base tracking-tight">Bangalore Finals</h4>
                    <p className="font-medium text-gray-300 text-sm tracking-wide">Mar 20, 2026 • Bengaluru Sports Arena</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black border border-gray-800 rounded-3xl p-8">
              <h3 className="font-black text-white text-xl tracking-tight mb-6">Venue Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                  <div className="w-12 h-12 bg-orange-400/20 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white text-base tracking-tight">Event Timing</h4>
                    <p className="font-medium text-gray-300 text-sm tracking-wide">6:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                  <div className="w-12 h-12 bg-orange-400/20 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white text-base tracking-tight">Expected Attendance</h4>
                    <p className="font-medium text-gray-300 text-sm tracking-wide">2000+ participants per event</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                  <div className="w-12 h-12 bg-orange-400/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white text-base tracking-tight">Coverage Area</h4>
                    <p className="font-medium text-gray-300 text-sm tracking-wide">3 major cities, 6+ venues</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Maps;