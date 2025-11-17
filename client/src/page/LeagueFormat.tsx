import { Trophy, MapPin, Target, Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const LeagueFormat = () => {
  const cityEvents = [
    {
      city: "Delhi",
      venue: "Jawaharlal Nehru Stadium",
      date: "December 2025",
      participants: "200+",
      color: "bg-orange-500",
      icon: <MapPin className="w-6 h-6" />,
    },
    {
      city: "Mumbai",
      venue: "Andheri Sports Complex",
      date: "January 2026",
      participants: "250+",
      color: "bg-purple-600",
      icon: <MapPin className="w-6 h-6" />,
    },
    {
      city: "Bangalore",
      venue: "Kanteerava Stadium",
      date: "February 2026",
      participants: "300+",
      color: "bg-blue-600",
      icon: <MapPin className="w-6 h-6" />,
    },
  ];

  const leagueStructure = [
    {
      phase: "City Championships",
      description: "Individual city events held across Delhi, Mumbai, and Bangalore",
      icon: <Trophy className="w-8 h-8" />,
    },
    {
      phase: "City Champions",
      description: "Top performers from each city qualify for the National Finale",
      icon: <Target className="w-8 h-8" />,
    },
    {
      phase: "National Finale",
      description: "Ultimate showdown for national championship and territory marking",
      icon: <Award className="w-8 h-8" />,
    },
  ];

  return (
    <div className="bg-black min-h-screen text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="w-full py-20 relative overflow-hidden border-b border-gray-800">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
              <Trophy className="w-4 h-4 text-orange-400" />
              <span className="font-bold text-orange-400 text-sm tracking-wide">National Competition</span>
            </div>
            <h1 className="font-black text-white text-3xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
              LEAGUE FORMAT & STRUCTURE
            </h1>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              Clublympics is a multi-city national competition where athletes compete for their clubs and cities, earning territory ownership and national glory.
            </p>
          </div>
        </div>
      </section>

      {/* League Structure */}
      <section className="w-full py-20 bg-black border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-wide leading-tight mb-4">
              How the League Works
            </h2>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              A structured progression from city championships to national glory
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leagueStructure.map((phase, index) => (
              <Card key={index} className="bg-black border border-orange-400 rounded-3xl hover:border-orange-400 transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-400/10 rounded-2xl mb-6 border-2 border-orange-400/20 group-hover:bg-orange-400 group-hover:border-orange-400 transition-all">
                    <div className="text-orange-400 group-hover:text-black transition-colors">{phase.icon}</div>
                  </div>
                  <div className="font-bold text-orange-400 text-lg tracking-wide mb-3">
                    Phase {index + 1}
                  </div>
                  <h3 className="font-black text-white text-xl md:text-2xl tracking-tight leading-tight mb-4">
                    {phase.phase}
                  </h3>
                  <p className="font-medium text-gray-300 text-base leading-relaxed">
                    {phase.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* City Events */}
      <section className="w-full py-20 bg-black border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
              City Championships
            </h2>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Compete in your city and represent your club for territorial supremacy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cityEvents.map((event, index) => (
              <Card key={index} className="bg-black border-2 border-orange-400 rounded-3xl overflow-hidden hover:border-orange-400 transition-all group">
                <CardContent className="p-0">
                  <div className={`${event.color} p-8 text-white flex items-center justify-between`}>
                    <h3 className="font-black text-2xl md:text-3xl tracking-wide">{event.city}</h3>
                    <div className="text-white/80 group-hover:text-white transition-colors">{event.icon}</div>
                  </div>
                  <div className="p-8">
                    <div className="space-y-5 text-white">
                      <div>
                        <div className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">Venue</div>
                        <div className="font-bold tracking-wide">{event.venue}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">Date</div>
                        <div className="font-bold tracking-wide">{event.date}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">Participants</div>
                        <div className="font-bold tracking-wide">{event.participants} Athletes</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Territory Marking */}
      <section className="w-full py-20 bg-black border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
              Territory Marking System
            </h2>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Winning clubs claim their city's territory on the national map, representing dominance and achievement
            </p>
          </div>

          <Card className="bg-black border border-orange-400 rounded-3xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="font-black text-white text-xl md:text-2xl tracking-tight leading-tight mb-6">
                    How Territory is Awarded
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-orange-400 hover:border-orange-400 transition-all">
                      <div className="w-3 h-10 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                      <div>
                        <h4 className="font-black text-white text-lg tracking-tight mb-2">City Champion</h4>
                        <p className="font-medium text-gray-300 text-base leading-relaxed">
                          The club with the highest total points in a city championship claims that territory
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-orange-400 hover:border-orange-400 transition-all">
                      <div className="w-3 h-10 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                      <div>
                        <h4 className="font-black text-white text-lg tracking-tight mb-2">National Finale</h4>
                        <p className="font-medium text-gray-300 text-base leading-relaxed">
                          City champions compete for the ultimate national title and additional territories
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-orange-400 hover:border-orange-400 transition-all">
                      <div className="w-3 h-10 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                      <div>
                        <h4 className="font-black text-white text-lg tracking-tight mb-2">Territory Map</h4>
                        <p className="font-medium text-gray-300 text-base leading-relaxed">
                          Live map shows which clubs control Delhi, Mumbai, and Bangalore territories
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black rounded-2xl p-8 border border-orange-400 flex items-center justify-center min-h-[300px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248847.9857307864!2d77.3560978582031!3d12.953845800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1651750269403!5m2!1sen!2sin"
                    width="100%" 
                    height="300" 
                    style={{ border: 0, borderRadius: '16px' }}
                    allowFullScreen 
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bangalore City Map"
                  ></iframe>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Points System */}
      <section className="w-full py-20 bg-black border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
              Points System
            </h2>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Clubs earn points based on their athletes' performance in each event
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { position: "1st Place", points: "100", color: "bg-orange-400" },
              { position: "2nd Place", points: "75", color: "bg-gray-400" },
              { position: "3rd Place", points: "50", color: "bg-orange-600" },
              { position: "4th-10th", points: "25-10", color: "bg-gray-800" },
            ].map((rank, index) => (
              <Card key={index} className="bg-black border border-orange-400 rounded-3xl overflow-hidden hover:border-orange-400 transition-all group">
                <CardContent className="p-6 text-center">
                  <div className={`${rank.color} w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white font-black text-2xl`}>
                    {index + 1}
                  </div>
                  <h3 className="font-black text-white text-lg tracking-tight mb-2">
                    {rank.position}
                  </h3>
                  <p className="font-black text-orange-400 text-2xl md:text-3xl tracking-wide">
                    {rank.points}
                  </p>
                  <p className="font-medium text-gray-400 text-xs tracking-wide mt-1 uppercase">
                    Points
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LeagueFormat;
