import React, { useState } from 'react';
import { Quote, Star, Building2, TrendingUp, Award, Users, ChevronLeft, ChevronRight, Mail, Phone } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const BrandTestimonials = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Partners' },
    { id: 'fitness', name: 'Fitness Brands' },
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'technology', name: 'Technology' },
    { id: 'apparel', name: 'Apparel' },
  ];

  const testimonials = [
    {
      id: 1,
      brandName: 'FitPro Nutrition',
      category: 'nutrition',
      rating: 5,
      testimonial: 'Partnering with Clublympics has been transformative for our brand. The engagement with fitness enthusiasts is unparalleled, and the brand visibility across multiple cities has significantly boosted our market presence.',
      partnershipType: 'Gold Sponsor',
      duration: '2 years',
      roi: '320%',
      logo: 'https://logo.clearbit.com/fitbit.com',
      website: 'fitpronutrition.com',
      contact: 'marketing@fitpronutrition.com',
      achievements: ['Best Sponsor Activation 2025', 'Highest Engagement Rate', 'Brand Excellence Award'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
    },
    {
      id: 2,
      brandName: 'Athletic Gear Co.',
      category: 'apparel',
      rating: 4.9,
      testimonial: 'Clublympics provides the perfect platform for our athletic apparel brand. The quality of athletes and events aligns perfectly with our brand values, and the sponsorship ROI has exceeded our expectations.',
      partnershipType: 'Silver Sponsor',
      duration: '1.5 years',
      roi: '280%',
      logo: 'https://logo.clearbit.com/nike.com',
      website: 'athleticgear.com',
      contact: 'partnerships@athleticgear.com',
      achievements: ['Innovative Brand Activation', 'Social Media Impact', 'Product Integration Success'],
      image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=800'
    },
    {
      id: 3,
      brandName: 'TechFit Solutions',
      category: 'technology',
      rating: 5,
      testimonial: 'The technology integration opportunities with Clublympics have been fantastic. We\'ve been able to showcase our fitness tracking solutions to thousands of engaged users, leading to significant business growth.',
      partnershipType: 'Technology Partner',
      duration: '3 years',
      roi: '450%',
      logo: 'https://logo.clearbit.com/underarmour.com',
      website: 'techfitsolutions.com',
      contact: 'business@techfitsolutions.com',
      achievements: ['Technology Innovation Award', 'User Engagement Leader', 'Partnership Excellence'],
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'
    },
    {
      id: 4,
      brandName: 'PowerFuel Sports',
      category: 'nutrition',
      rating: 4.8,
      testimonial: 'Clublympics events provide the ideal environment for our sports nutrition products. The authentic connection with athletes and fitness enthusiasts has helped us build trust and credibility in the market.',
      partnershipType: 'Bronze Sponsor',
      duration: '1 year',
      roi: '210%',
      logo: 'https://logo.clearbit.com/gnc.com',
      website: 'powerfuel.com',
      contact: 'sponsorships@powerfuel.com',
      achievements: ['New Partner Success', 'Market Penetration Award', 'Brand Recognition Growth'],
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800'
    },
    {
      id: 5,
      brandName: 'Elite Fitness Equipment',
      category: 'fitness',
      rating: 5,
      testimonial: 'Our partnership with Clublympics has positioned us as a leader in the fitness equipment space. The exposure to serious athletes and fitness clubs has generated quality leads and strengthened our brand reputation.',
      partnershipType: 'Gold Sponsor',
      duration: '2.5 years',
      roi: '380%',
      logo: 'https://logo.clearbit.com/decathlon.com',
      website: 'elitefitnessequipment.com',
      contact: 'partners@elitefitnessequipment.com',
      achievements: ['Equipment Excellence Award', 'Long-term Partnership Success', 'Industry Leadership'],
      image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=800'
    },
    {
      id: 6,
      brandName: 'SportWear Pro',
      category: 'apparel',
      rating: 4.7,
      testimonial: 'The brand alignment with Clublympics has been perfect for our athletic wear line. The events provide excellent showcase opportunities, and the audience demographics match our target market precisely.',
      partnershipType: 'Silver Sponsor',
      duration: '1 year',
      roi: '240%',
      logo: 'https://logo.clearbit.com/adidas.com',
      website: 'sportwearpro.com',
      contact: 'marketing@sportwearpro.com',
      achievements: ['Brand Visibility Success', 'Target Market Engagement', 'Product Showcase Excellence'],
      image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=800'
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
                          <Building2 className="w-4 h-4 text-orange-400" />
                          <span className="font-bold text-orange-400 text-sm tracking-wide">Partner Success Stories</span>
                      </div>
                      <h1 className="font-black text-white text-[42px] md:text-[52px] tracking-tight leading-tight mb-6">
                          Brand Testimonials
                      </h1>
                      <p className="font-medium text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
                          Discover how leading brands are achieving exceptional results through strategic partnerships with Clublympics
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
                                  alt={filteredTestimonials[currentTestimonial]?.brandName}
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
                                  <h3 className="text-2xl font-black mb-2">{filteredTestimonials[currentTestimonial]?.brandName}</h3>
                                  <div className="flex items-center gap-4 text-gray-300">
                                      <Badge className="bg-orange-400 text-black font-bold">
                                          {filteredTestimonials[currentTestimonial]?.partnershipType}
                                      </Badge>
                                      <span className="text-sm">{filteredTestimonials[currentTestimonial]?.duration} partnership</span>
                                  </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4 mb-8">
                                  <div className="bg-orange-400/10 rounded-2xl p-4 border border-orange-400/20">
                                      <TrendingUp className="w-6 h-6 text-orange-400 mb-2" />
                                      <div className="text-2xl font-black text-orange-400">{filteredTestimonials[currentTestimonial]?.roi}</div>
                                      <div className="text-sm text-gray-300">ROI Achieved</div>
                                  </div>
                                  <div className="bg-orange-400/10 rounded-2xl p-4 border border-orange-400/20">
                                      <Award className="w-6 h-6 text-orange-400 mb-2" />
                                      <div className="text-2xl font-black text-orange-400">{filteredTestimonials[currentTestimonial]?.achievements?.length || 0}</div>
                                      <div className="text-sm text-gray-300">Awards Won</div>
                                  </div>
                              </div>

                              <div className="flex items-center justify-between">
                                  <div>
                                      <p className="text-sm text-gray-400">Contact</p>
                                      <p className="font-semibold">{filteredTestimonials[currentTestimonial]?.contact}</p>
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
                          All Partner Stories
                      </h2>
                      <p className="font-medium text-gray-300 text-lg max-w-2xl mx-auto">
                          Learn how brands across different industries are succeeding with Clublympics
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredTestimonials.map((testimonial) => (
                          <Card key={testimonial.id} className="bg-black border border-gray-800 overflow-hidden hover:border-orange-400 transition-all group">
                              <div className="relative w-full h-48 bg-cover bg-center filter grayscale hover:grayscale-0 transition-all duration-300" style={{ backgroundImage: `url(${testimonial.image})` }}>
                                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                                  <div className="absolute top-4 right-4">
                                      <Badge className="bg-orange-400 text-black font-bold">
                                          {testimonial.partnershipType}
                                      </Badge>
                                  </div>
                              </div>
                              <CardContent className="p-6 space-y-4">
                                  <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                          <div className="w-12 h-12 bg-orange-400/10 rounded-xl flex items-center justify-center border border-orange-400/20">
                                              <img src={testimonial.logo} alt={testimonial.brandName} className="w-8 h-8 object-contain" />
                                          </div>
                                          <h3 className="font-black text-white text-lg tracking-tight">{testimonial.brandName}</h3>
                                      </div>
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

                                  <div className="grid grid-cols-2 gap-4">
                                      <div className="text-center p-3 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                                          <div className="text-lg font-black text-orange-400">{testimonial.roi}</div>
                                          <div className="text-xs text-gray-300">ROI</div>
                                      </div>
                                      <div className="text-center p-3 bg-orange-400/10 rounded-2xl border border-orange-400/20">
                                          <div className="text-lg font-black text-orange-400">{testimonial.duration}</div>
                                          <div className="text-xs text-gray-300">Partnership</div>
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
                                      <div className="flex items-center gap-2 text-gray-400 text-xs">
                                          <Mail size={14} className="text-orange-400" />
                                          <span>{testimonial.contact}</span>
                                      </div>
                                  </div>
                              </CardContent>
                          </Card>
                      ))}
                  </div>
              </div>
          </section>

          {/* Partnership Statistics */}
          <section className="w-full py-16 border-b border-gray-800">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-12">
                      <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
                          Partnership Success Metrics
                      </h2>
                      <p className="font-medium text-gray-300 text-lg max-w-2xl mx-auto">
                          Measurable results for our brand partners
                      </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">25+</div>
                          <p className="text-gray-400 font-medium">Brand Partners</p>
                      </div>
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">310%</div>
                          <p className="text-gray-400 font-medium">Average ROI</p>
                      </div>
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">2M+</div>
                          <p className="text-gray-400 font-medium">Audience Reach</p>
                      </div>
                      <div className="text-center">
                          <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2">95%</div>
                          <p className="text-gray-400 font-medium">Partner Retention</p>
                      </div>
                  </div>
              </div>
          </section>

          {/* Partnership CTA */}
          <section className="w-full py-16">
              <div className="container mx-auto px-6 text-center">
                  <Building2 className="w-16 h-16 text-orange-400 mx-auto mb-6" />
                  <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight mb-4">
                      Become a Partner
                  </h2>
                  <p className="font-medium text-gray-300 text-lg mb-8">
                      Join successful brands leveraging Clublympics for exceptional growth and engagement
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button className="bg-orange-400 text-black hover:bg-orange-300 rounded-full h-12 px-8 font-bold">
                          Explore Partnership Options
                      </Button>
                      <Button variant="outline" className="border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black rounded-full h-12 px-8 font-bold">
                          Download Partnership Kit
                      </Button>
                  </div>
              </div>
          </section>

          <Footer />
      </div>
  );
};

export default BrandTestimonials;