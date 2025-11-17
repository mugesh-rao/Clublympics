import React, { useState } from 'react';
import { Quote, Star, MapPin, Trophy, Users, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const ClubTestimonials = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Clubs' },
    { id: 'champions', name: 'Champions' },
    { id: 'rising', name: 'Rising Stars' },
    { id: 'community', name: 'Community Leaders' },
  ];

  const testimonials = [
    {
      id: 1,
      clubName: 'Delhi Fitness Warriors',
      location: 'Delhi',
      category: 'champions',
      rating: 5,
      testimonial: 'Clublympics has transformed our training approach. The hybrid competition format pushed our athletes to new heights, and the real-time tracking kept everyone engaged throughout the event.',
      achievements: ['City Champions 2025', 'Best Performance Award', 'Top Club Ranking'],
      members: 45,
      events: 12,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
      captain: 'Rajesh Kumar',
      established: '2019'
    },
    {
      id: 2,
      clubName: 'Mumbai Athletic Club',
      location: 'Mumbai',
      category: 'champions',
      rating: 5,
      testimonial: 'The organization and professionalism of Clublympics events are unmatched. Our members love the competitive yet supportive atmosphere. The territory ownership concept adds an exciting strategic element.',
      achievements: ['League Winners 2024', 'Sportsmanship Award', 'Most Improved Club'],
      members: 62,
      events: 15,
      image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=800',
      captain: 'Priya Sharma',
      established: '2018'
    },
    {
      id: 3,
      clubName: 'Bangalore Strength Collective',
      location: 'Bangalore',
      category: 'rising',
      rating: 4.8,
      testimonial: 'As a newer club, Clublympics gave us the perfect platform to showcase our talent. The event structure is beginner-friendly yet challenging enough for experienced athletes.',
      achievements: ['Rising Star Award 2025', 'Best New Club', 'Community Impact'],
      members: 28,
      events: 8,
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
      captain: 'Arun Patel',
      established: '2023'
    },
    {
      id: 4,
      clubName: 'Pune Fitness Community',
      location: 'Pune',
      category: 'community',
      rating: 4.9,
      testimonial: 'Clublympics brought our fitness community together like never before. The events are well-organized, and the emphasis on both individual and team performance creates great camaraderie.',
      achievements: ['Community Leaders 2025', 'Volunteer Excellence', 'Inclusive Fitness Award'],
      members: 35,
      events: 10,
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800',
      captain: 'Sneha Deshmukh',
      established: '2020'
    },
    {
      id: 5,
      clubName: 'Hyderabad Elite Athletes',
      location: 'Hyderabad',
      category: 'champions',
      rating: 5,
      testimonial: 'The competitive format of Clublympics is exactly what serious athletes need. The combination of running and strength events tests true fitness, and the live leaderboards add excitement.',
      achievements: ['National Qualifiers 2025', 'Performance Excellence', 'Technical Mastery'],
      members: 52,
      events: 14,
      image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=800',
      captain: 'Vikram Reddy',
      established: '2017'
    },
    {
      id: 6,
      clubName: 'Chennai Fitness United',
      location: 'Chennai',
      category: 'rising',
      rating: 4.7,
      testimonial: 'Joining Clublympics was the best decision for our club. The events are challenging but fair, and the support from organizers helps new clubs like ours grow and improve.',
      achievements: ['Fastest Growing Club 2025', 'Dedication Award', 'Team Spirit'],
      members: 22,
      events: 6,
      image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=800',
      captain: 'Karthik Ranganathan',
      established: '2024'
    }
  ];

  const filteredTestimonials = selectedCategory === 'all' 
    ? testimonials 
    : testimonials.filter(testimonial => testimonial.category === selectedCategory);

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  return (
      <div className="bg-black min-h-screen text-white">
          <Navigation />
          
          {/* Hero Section */}
          <section className="w-full py-20 border-b border-gray-800">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-16">
                      <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                          <Trophy className="w-4 h-4 text-orange-400" />
                          <span className="font-bold text-orange-400 text-sm tracking-wide">Club Success Stories</span>
                      </div>
                      <h1 className="font-black text-white text-[42px] md:text-[52px] tracking-tight leading-tight mb-6">
                          Club Testimonials
                      </h1>
                      <p className="font-medium text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
                          Hear from our partner clubs about their Clublympics experience and how our competitions have helped their athletes grow and succeed.
                      </p>
                  </div>
              </div>
          </section>

          {/* Featured Testimonial */}
          <section className="w-full py-16 border-b border-gray-800">
              <div className="container mx-auto px-6">
                  <div className="bg-black border border-orange-400 rounded-3xl overflow-hidden">
                      <div className="grid grid-cols-1 lg:grid-cols-2">
                          <div className="relative h-64 lg:h-auto">
                              <img
                                  src={filteredTestimonials[currentTestimonial]?.image}
                                  alt={filteredTestimonials[currentTestimonial]?.clubName}
                                  className="w-full h-full object-cover filter grayscale"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          </div>
                          <div className="p-8 md:p-12 text-white">
                              <div className="flex items-center gap-2 mb-6">
                                  <Quote className="w-8 h-8 text-orange-400" />
                                  <div className="flex">
                                      {[...Array(5)].map((_, i) => (
                                          <Star
                                              key={i}
                                              size={20}
                                              className={i < Math.floor(filteredTestimonials[currentTestimonial]?.rating || 0) ? "text-orange-400 fill-orange-400" : "text-gray-600"}
                                          />
                                      ))}
                                  </div>
                              </div>
                              
                              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8">
                                  "{filteredTestimonials[currentTestimonial]?.testimonial}"
                              </blockquote>
                              
                              <div className="mb-8">
                                  <h3 className="text-2xl font-black mb-2">{filteredTestimonials[currentTestimonial]?.clubName}</h3>
                                  <div className="flex items-center gap-4 text-gray-300">
                                      <div className="flex items-center gap-1">
                                          <MapPin size={16} className="text-orange-400" />
                                          <span className="text-sm">{filteredTestimonials[currentTestimonial]?.location}</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                          <Users size={16} className="text-orange-400" />
                                          <span className="text-sm">{filteredTestimonials[currentTestimonial]?.members} members</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                          <Calendar size={16} className="text-orange-400" />
                                          <span className="text-sm">Since {filteredTestimonials[currentTestimonial]?.established}</span>
                                      </div>
                                  </div>
                              </div>

                              <div className="flex items-center justify-between">
                                  <div>
                                      <p className="text-sm text-gray-400">Club Captain</p>
                                      <p className="font-semibold">{filteredTestimonials[currentTestimonial]?.captain}</p>
                                  </div>
                                  <div className="flex gap-2">
                                      <Button
                                          onClick={prevTestimonial}
                                          variant="outline"
                                          size="icon"
                                          className="rounded-full border-orange-400/20 text-white hover:bg-orange-400/10"
                                      >
                                          <ChevronLeft className="w-5 h-5" />
                                      </Button>
                                      <Button
                                          onClick={nextTestimonial}
                                          variant="outline"
                                          size="icon"
                                          className="rounded-full border-orange-400/20 text-white hover:bg-orange-400/10"
                                      >
                                          <ChevronRight className="w-5 h-5" />
                                      </Button>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>

          {/* Category Filter */}
          <section className="w-full py-8 border-b border-gray-800">
              <div className="container mx-auto px-6">
                  <div className="flex flex-wrap justify-center gap-3">
                      {categories.map((category) => (
                          <button
                              key={category.id}
                              onClick={() => setSelectedCategory(category.id)}
                              className={`px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all ${
                                  selectedCategory === category.id
                                      ? 'bg-orange-400 text-black'
                                      : 'bg-black border-2 border-gray-800 text-white hover:border-orange-400'
                              }`}
                          >
                              {category.name}
                          </button>
                      ))}
                  </div>
              </div>
          </section>

          {/* Testimonials Grid */}
          <section className="w-full py-16 border-b border-gray-800">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-12">
                      <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
                          All Club Stories
                      </h2>
                      <p className="font-medium text-gray-300 text-lg max-w-2xl mx-auto">
                          Discover how clubs across India are excelling with Clublympics
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredTestimonials.map((testimonial) => (
                          <Card key={testimonial.id} className="bg-black border border-gray-800 overflow-hidden hover:border-orange-400 transition-all group">
                              <div className="relative w-full h-48 bg-cover bg-center filter grayscale hover:grayscale-0 transition-all duration-300" style={{ backgroundImage: `url(${testimonial.image})` }}>
                                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                                  <div className="absolute top-4 right-4">
                                      <Badge className="bg-orange-400 text-black font-bold">
                                          {testimonial.location}
                                      </Badge>
                                  </div>
                              </div>
                              <CardContent className="p-6 space-y-4">
                                  <div className="flex items-center justify-between">
                                      <h3 className="font-black text-white text-xl tracking-tight">{testimonial.clubName}</h3>
                                      <div className="flex items-center gap-1">
                                          {[...Array(5)].map((_, i) => (
                                              <Star
                                                  key={i}
                                                  size={16}
                                                  className={i < Math.floor(testimonial.rating) ? "text-orange-400 fill-orange-400" : "text-gray-600"}
                                              />
                                          ))}
                                      </div>
                                  </div>

                                  <blockquote className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                                      "{testimonial.testimonial}"
                                  </blockquote>

                                  <div className="flex items-center gap-4 text-gray-400 text-sm">
                                      <div className="flex items-center gap-1">
                                          <Users size={16} className="flex-shrink-0 text-orange-400" />
                                          <span>{testimonial.members} members</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                          <Calendar size={16} className="flex-shrink-0 text-orange-400" />
                                          <span>{testimonial.events} events</span>
                                      </div>
                                  </div>

                                  <div className="space-y-2">
                                      <p className="font-medium text-white text-sm tracking-wide">Key Achievements:</p>
                                      <div className="flex flex-wrap gap-2">
                                          {testimonial.achievements.slice(0, 2).map((achievement, index) => (
                                              <Badge key={index} variant="secondary" className="text-xs bg-orange-400/10 border-orange-400/20 text-orange-400">
                                                  {achievement}
                                              </Badge>
                                          ))}
                                          {testimonial.achievements.length > 2 && (
                                              <Badge variant="outline" className="text-xs border-gray-700 text-gray-400">
                                                  +{testimonial.achievements.length - 2} more
                                              </Badge>
                                          )}
                                      </div>
                                  </div>

                                  <div className="pt-2 border-t border-gray-800">
                                      <p className="text-xs text-gray-400">Captain: {testimonial.captain}</p>
                                  </div>
                              </CardContent>
                          </Card>
                      ))}
                  </div>
              </div>
          </section>

          {/* Club Statistics */}
          <section className="w-full py-16 border-b border-gray-800">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-12">
                      <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
                          Club Community Impact
                      </h2>
                      <p className="font-medium text-gray-300 text-lg max-w-2xl mx-auto">
                          Growing together through competitive fitness
                      </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">50+</div>
                          <p className="text-gray-400 font-medium">Active Clubs</p>
                      </div>
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">2000+</div>
                          <p className="text-gray-400 font-medium">Athletes</p>
                      </div>
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">100+</div>
                          <p className="text-gray-400 font-medium">Events Hosted</p>
                      </div>
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">15</div>
                          <p className="text-gray-400 font-medium">Cities</p>
                      </div>
                  </div>
              </div>
          </section>

          {/* Join CTA */}
          <section className="w-full py-16">
              <div className="container mx-auto px-6 text-center">
                  <Trophy className="w-16 h-16 text-orange-400 mx-auto mb-6" />
                  <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
                      Join Our Club Community
                  </h2>
                  <p className="font-medium text-gray-300 text-lg mb-8">
                      Register your club and start competing in India's premier fitness league
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button className="bg-orange-400 text-black hover:bg-orange-300 rounded-full h-12 px-8 font-bold">
                          Register Your Club
                      </Button>
                      <Button variant="outline" className="border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black rounded-full h-12 px-8 font-bold">
                          Learn More
                      </Button>
                  </div>
              </div>
          </section>

          <Footer />
      </div>
  );
};

export default ClubTestimonials;