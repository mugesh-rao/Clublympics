import { useState, useEffect } from 'react';
import { Star, Mail, Phone, Building2, Check } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select } from '../components/ui/select';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';
import sponsorService, { Sponsor } from '../services/firebase/sponsorService';

const CACHE_KEY = 'clublympics_sponsors_page_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CachedSponsors {
  data: Sponsor[];
  timestamp: number;
}

const hasSessionStorage = (): boolean =>
  typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';

const getCachedSponsors = (): Sponsor[] | null => {
  if (!hasSessionStorage()) return null;
  
  try {
    const cached = window.sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const parsed: CachedSponsors = JSON.parse(cached);
    const now = Date.now();
    
    if (now - parsed.timestamp < CACHE_DURATION) {
      return parsed.data;
    }
    
    window.sessionStorage.removeItem(CACHE_KEY);
    return null;
  } catch (error) {
    console.error('Error reading sponsor cache:', error);
    return null;
  }
};

const setCachedSponsors = (sponsors: Sponsor[]): void => {
  if (!hasSessionStorage()) return;
  
  try {
    const cache: CachedSponsors = {
      data: sponsors,
      timestamp: Date.now(),
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error('Error caching sponsors:', error);
  }
};

const getDefaultLogo = (name: string): string => {
  // Generate a simple placeholder logo URL or use a default image
  return `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23f97316" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23000" font-size="24" font-weight="bold"%3E${encodeURIComponent(name.substring(0, 2).toUpperCase())}%3C/text%3E%3C/svg%3E`;
};

const Sponsors = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    tier: 'silver',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSponsors = async () => {
      // Check cache first
      const cached = getCachedSponsors();
      if (cached) {
        setSponsors(cached);
        setLoading(false);
        return;
      }

      // Fetch from Firebase
      try {
        setLoading(true);
        const allSponsors = await sponsorService.listSponsors({ status: 'Active' });
        setSponsors(allSponsors);
        setCachedSponsors(allSponsors);
      } catch (error) {
        console.error('Error fetching sponsors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  // Group sponsors by tier
  const goldSponsors = sponsors.filter(s => s.tier === 'Gold');
  const silverSponsors = sponsors.filter(s => s.tier === 'Silver');
  const bronzeSponsors = sponsors.filter(s => s.tier === 'Bronze');

  const benefits = [
    "Logo placement on all event materials and signage",
    "Brand visibility across digital platforms and social media",
    "Booth space at all event venues",
    "Speaking opportunities during opening/closing ceremonies",
    "Access to athlete database for targeted marketing",
    "Featured in event highlight videos and photography",
    "Co-branded merchandise opportunities",
    "VIP access passes for company representatives",
  ];

  const activationGallery = [
    { title: "Delhi Championship 2025", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600" },
    { title: "Mumbai Circuit 2025", image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?w=600" },
    { title: "Bangalore Qualifier 2025", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600" },
    { title: "National Finale 2025", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="w-full py-20 relative overflow-hidden border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
              <Star className="w-4 h-4 text-orange-400" />
              <span className="font-bold text-orange-400 text-sm tracking-wide">Partnership Opportunities</span>
            </div>
            <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
              OUR SPONSORS & PARTNERS
            </h1>
            <p className="font-medium text-gray-300 text-base md:text-lg tracking-wide leading-relaxed max-w-3xl mx-auto">
              Join India's premier fitness competition platform and connect with thousands of health-conscious athletes and fitness enthusiasts
            </p>
          </div>
        </div>
      </section>

      {/* Gold Sponsors */}
      <section className="w-full py-20 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Star className="w-8 h-8 text-orange-400 fill-orange-400" />
            <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight leading-tight">
              Gold Sponsors
            </h2>
            <Star className="w-8 h-8 text-orange-400 fill-orange-400" />
          </div>
           
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-400 text-lg">Loading sponsors...</div>
            </div>
          ) : goldSponsors.length === 0 ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-400 text-lg">No Gold sponsors at the moment</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {goldSponsors.map((sponsor) => (
                <Card key={sponsor.id} className="bg-black border-2 border-orange-400 rounded-3xl hover:border-orange-400 transition-all hover:scale-105 transform duration-300">
                  <CardContent className="p-8 text-center">
                    <a
                      href={sponsor.website || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="w-full h-full mx-auto mb-6 bg-black rounded-2xl border border-orange-400 flex items-center justify-center overflow-hidden">
                        <img
                          src={sponsor.logoUrl || getDefaultLogo(sponsor.name)}
                          alt={sponsor.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = getDefaultLogo(sponsor.name);
                          }}
                        />
                      </div>
                      <h3 className="font-black text-white text-2xl tracking-tight mb-2">{sponsor.name}</h3>
                      <p className="font-medium text-gray-400 text-sm tracking-wide opacity-50">{sponsor.website || 'No website'}</p>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Silver Sponsors */}
      <section className="w-full py-20 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Star className="w-7 h-7 text-orange-400 fill-orange-400" />
            <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight leading-tight">
              Silver Sponsors
            </h2>
            <Star className="w-7 h-7 text-orange-400 fill-orange-400" />
          </div>
           
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-400 text-lg">Loading sponsors...</div>
            </div>
          ) : silverSponsors.length === 0 ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-400 text-lg">No Silver sponsors at the moment</div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {silverSponsors.map((sponsor) => (
                <Card key={sponsor.id} className="bg-black border border-orange-400 rounded-3xl hover:border-orange-400 transition-all">
                  <CardContent className="p-8 text-center">
                    <a
                      href={sponsor.website || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="w-full h-full mx-auto mb-4 bg-black rounded-xl flex items-center justify-center overflow-hidden">
                        <img
                          src={sponsor.logoUrl || getDefaultLogo(sponsor.name)}
                          alt={sponsor.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = getDefaultLogo(sponsor.name);
                          }}
                        />
                      </div>
                      <h4 className="font-bold text-white text-base tracking-tight">{sponsor.name}</h4>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bronze Sponsors */}
      <section className="w-full py-20 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Star className="w-6 h-6 text-orange-400 fill-orange-400" />
            <h2 className="font-black text-white text-3xl md:text-4xl tracking-tight leading-tight">
              Bronze Sponsors
            </h2>
            <Star className="w-6 h-6 text-orange-400 fill-orange-400" />
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-400 text-lg">Loading sponsors...</div>
            </div>
          ) : bronzeSponsors.length === 0 ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-400 text-lg">No Bronze sponsors at the moment</div>
            </div>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
              {bronzeSponsors.map((sponsor) => (
                <Card key={sponsor.id} className="bg-black border border-orange-400 rounded-3xl hover:border-orange-400 transition-all">
                  <CardContent className="p-6 text-center">
                    <a
                      href={sponsor.website || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="w-full h-full mx-auto mb-3 bg-black rounded-lg flex items-center justify-center overflow-hidden">
                        <img
                          src={sponsor.logoUrl || getDefaultLogo(sponsor.name)}
                          alt={sponsor.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = getDefaultLogo(sponsor.name);
                          }}
                        />
                      </div>
                      <p className="font-medium text-white text-sm tracking-wide">{sponsor.name}</p>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Activation Gallery */}
      <section className="w-full py-20 bg-black">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-medium text-white text-[36px] tracking-[-0.80px] leading-[48px] mb-4">
              Sponsor Activations
            </h2>
            <p className="font-medium text-white text-lg tracking-[-0.32px] leading-relaxed opacity-70 max-w-2xl mx-auto">
              See how our sponsors engage with athletes and fans at Clublympics events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activationGallery.map((item, index) => (
              <Card key={index} className="bg-[#131313] rounded-3xl border border-solid border-[#ffffff0d] overflow-hidden hover:scale-105 transform transition-transform">
                <CardContent className="p-0">
                  <div className="w-full h-48 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}></div>
                  <div className="p-4">
                    <p className="font-medium text-white text-sm tracking-[-0.24px] text-center">{item.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Benefits */}
      <section className="w-full py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-medium text-black text-[36px] tracking-[-0.80px] leading-[48px] mb-4">
              Why Sponsor Clublympics?
            </h2>
            <p className="font-medium text-black text-lg tracking-[-0.32px] leading-relaxed opacity-60 max-w-2xl mx-auto">
              Connect with our growing community of 10,000+ fitness enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-[#f9f9f9] rounded-3xl border border-solid border-[#e8e8e8]">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-6 h-6 bg-[#144796] rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="font-medium text-black text-base tracking-[-0.28px] leading-[24px]">{benefit}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Inquiry Form */}
      <section className="w-full py-20 bg-gradient-to-b from-white to-[#f9f9f9]">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-medium text-black text-[36px] tracking-[-0.80px] leading-[48px] mb-4">
              Become a Sponsor
            </h2>
            <p className="font-medium text-black text-lg tracking-[-0.32px] leading-relaxed opacity-60">
              Fill out the form below and our partnerships team will contact you
            </p>
          </div>

          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-medium text-black text-2xl tracking-[-0.32px] mb-2">Thank You!</h3>
                  <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
                    We'll get back to you within 48 hours
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Company Name *
                      </label>
                      <Input
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Contact Person *
                      </label>
                      <Input
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                        placeholder="Full Name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Email Address *
                      </label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="email@company.com"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Phone Number *
                      </label>
                      <Input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="+91 XXXXXXXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Interested Sponsorship Tier *
                    </label>
                    <Select
                      required
                      value={formData.tier}
                      onChange={(e) => setFormData({...formData, tier: e.target.value})}
                    >
                      <option value="gold">Gold Sponsor</option>
                      <option value="silver">Silver Sponsor</option>
                      <option value="bronze">Bronze Sponsor</option>
                      <option value="custom">Custom Package</option>
                    </Select>
                  </div>

                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      className="flex w-full rounded-[20px] border border-solid border-[#e8e8e8] bg-white px-4 py-3 text-sm tracking-[-0.28px] placeholder:text-gray-500 placeholder:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144796] focus-visible:ring-offset-2 min-h-[120px]"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your sponsorship goals..."
                    />
                  </div>

                  <Button type="submit" className="w-full bg-[#144796] text-white rounded-[20px] h-12 hover:bg-[#144796]/90 font-medium text-base tracking-[-0.28px]">
                    Submit Inquiry
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Info */}
      <section className="w-full py-12 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <Mail className="w-6 h-6 mx-auto mb-3 text-orange-400" />
              <p className="font-bold text-orange-400 text-sm tracking-wide mb-1">Email</p>
              <p className="font-medium text-white text-base tracking-wide">sponsors@clublympics.com</p>
            </div>
            <div>
              <Phone className="w-6 h-6 mx-auto mb-3 text-orange-400" />
              <p className="font-bold text-orange-400 text-sm tracking-wide mb-1">Phone</p>
              <p className="font-medium text-white text-base tracking-wide">+91-XXXXXXXXXX</p>
            </div>
            <div>
              <Building2 className="w-6 h-6 mx-auto mb-3 text-orange-400" />
              <p className="font-bold text-orange-400 text-sm tracking-wide mb-1">Partnerships Team</p>
              <p className="font-medium text-white text-base tracking-wide">Available Mon-Fri, 9AM-6PM IST</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sponsors;
