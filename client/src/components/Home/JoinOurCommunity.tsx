import { Users, Trophy, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';

export const JoinOurCommunity = (): JSX.Element => {
  const communityFeatures = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Join Your Club",
      description: "Connect with fellow athletes and represent your club in city championships",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Track Your Progress",
      description: "View your performance history, rankings, and downloadable certificates",
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Stay Updated",
      description: "Get event reminders and updates via email for all registered competitions",
    },
  ];

  const stats = [
    { number: "3", label: "Cities" },
    { number: "2", label: "Categories" },
    { number: "1.5km", label: "Run Distance" },
    { number: "18+", label: "Age Requirement" },
  ];

  return (
    <section className="w-full py-16 md:py-24 relative bg-black border-t border-gray-800">
      <div className="container mx-auto px-6">
        {/* Premium Join Community Card */}
        <Card className="w-full bg-black border-0 overflow-hidden">
          <CardContent className="p-8 md:p-16">
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/10">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span className="font-semibold text-orange-400 text-sm tracking-wide">COMMUNITY</span>
              </div>
              <h2 className="font-bold text-white text-3xl md:text-4xl lg:text-5xl tracking-[-0.80px] leading-tight mb-6">
                Join Our Community
              </h2>
              <p className="font-medium text-white text-base md:text-lg tracking-[-0.32px] leading-relaxed opacity-80 max-w-3xl mx-auto">
                Become part of a thriving fitness community with real-time tracking, club competitions, and territory ownership across India's major cities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 md:mb-16">
              {communityFeatures.map((feature, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-400/10 mb-6 border-2 border-orange-400/20 group-hover:bg-orange-400 group-hover:scale-110 transition-all">
                    <div className="text-orange-400 group-hover:text-black transition-colors">{feature.icon}</div>
                  </div>
                  <h3 className="font-bold text-white text-xl tracking-[-0.32px] mb-3">{feature.title}</h3>
                  <p className="font-medium text-white text-base tracking-[-0.28px] leading-relaxed opacity-70">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.location.href = '/upcoming-events'}
                className="group bg-orange-400 text-black px-8 py-4 h-auto font-semibold text-base hover:bg-orange-300 transition-colors duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Register for Events
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => window.location.href = '/about'}
                variant="outline"
                className="border-2 border-orange-400 text-orange-400 px-8 py-4 h-auto font-semibold text-base hover:bg-orange-400 hover:text-black transition-all duration-300"
              >
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Premium Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center p-6 md:p-8 bg-black border border-gray-800 hover:border-orange-400 hover:shadow-xl transition-all group"
            >
              <CardContent className="p-0">
                <div className="font-bold text-white text-4xl md:text-5xl tracking-wide mb-3 group-hover:text-orange-400 transition-colors">
                  {stat.number}
                </div>
                <div className="font-semibold text-gray-400 text-sm md:text-base tracking-wide">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

