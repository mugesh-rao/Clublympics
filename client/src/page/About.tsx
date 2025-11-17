import { ArrowRight, CheckCircle, Trophy, Users, MapPin, Calendar, Target, Zap } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';
import { HeroBackground } from '../asset';

export function About() {
    const competitionFeatures = [
        { 
            icon: Zap,
            title: "Hybrid Events", 
            description: "Combining running and strength-based events into a unique competition format that tests complete athletic performance" 
        },
        { 
            icon: Target,
            title: "Real-Time Tracking", 
            description: "Live performance tracking with instant leaderboard updates via WebSockets for real-time competition" 
        },
        { 
            icon: Users,
            title: "Club Competition", 
            description: "Represent your club and compete for city territory ownership in the ultimate team challenge" 
        },
        { 
            icon: Trophy,
            title: "National League", 
            description: "City champions advance to compete in the national finale for ultimate glory and recognition" 
        },
        { 
            icon: Calendar,
            title: "Athlete Profiles", 
            description: "Complete athlete profiles with event history, downloadable certificates, and performance analytics" 
        },
        { 
            icon: MapPin,
            title: "Multi-City Events", 
            description: "Competitions across Delhi, Mumbai, and Bangalore with city championships leading to national finale" 
        },
    ];
    
    const competitionFormats = [
        {
            title: "Race Format",
            description: "1.5km Run → Indian Club Swings → KB Snatch-to-Press → Dumbbell Thrusters → 1.5km Run. Fastest completion time wins with penalties for improper form.",
            icon: "R",
            learnMoreLink: "/race-format",
        },
        {
            title: "League Format",
            description: "City events in Delhi, Mumbai, and Bangalore. City champions advance to compete in the National Finale for territory ownership.",
            icon: "L",
            learnMoreLink: "/league-format",
        },
    ];

    const stats = [
        { number: "10,000+", label: "Active Athletes" },
        { number: "50+", label: "Participating Clubs" },
        { number: "3", label: "Major Cities" },
        { number: "100+", label: "Events Completed" },
    ];

    return (
        <div className="bg-black min-h-screen text-white" style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Helvetica Neue, Helvetica, Arial, sans-serif' }}>
            <Navigation />
            
            {/* Hero Section */}
            <section className="relative h-screen">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src={HeroBackground}
                        alt="Fitness Competition"
                        className="w-full h-full object-cover filter grayscale"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                </div>
                
                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="container mx-auto px-6 text-center max-w-4xl">
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                            <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                            <span className="font-medium text-orange-400 text-sm tracking-wide">About Clublympics</span>
                        </div>
                        <h1 className="font-black text-white text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
                            National Fitness
                        </h1>
                        <h1 className="font-black text-white text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-8">
                            Competition Platform
                        </h1>
                        <p className="font-medium text-gray-300 text-base md:text-lg tracking-wide leading-relaxed max-w-2xl mx-auto">
                            Clublympics is a national-level fitness competition platform that combines running and
                            strength-based events into a hybrid league, connecting athletes, clubs, and fans in real-time.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Statement Section */}
            <section className="w-full py-20 md:py-24 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="font-black text-white text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-8">
                            Clublympics combines running and strength events to deliver
                            <span className="inline-flex items-center mx-2 px-4 py-1 border-2 border-orange-400 rounded-full">
                                <span className="font-black text-3xl md:text-4xl lg:text-5xl tracking-tight text-orange-400">
                                    the ultimate
                                </span>
                            </span>
                            fitness challenge to every athlete and club.
                        </h2>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="w-full py-16 md:py-20 border-t border-gray-800 bg-black">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-black text-orange-400 mb-2 tracking-tight">
                                    {stat.number}
                                </div>
                                <div className="text-gray-400 font-medium text-sm md:text-base tracking-wide">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Competition Features Section */}
            <section className="w-full py-20 md:py-24 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    {/* Header */}
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                            <CheckCircle className="w-4 h-4 text-orange-400" />
                            <span className="font-medium text-orange-400 text-sm tracking-wide">Competition Features</span>
                        </div>
                        <h2 className="font-black text-white text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-6">
                            Clublympics provides the most
                            <span className="inline-flex items-center mx-2 px-4 py-1 border-2 border-orange-400 rounded-full">
                                <span className="font-black text-3xl md:text-4xl lg:text-5xl tracking-tight text-orange-400">
                                    competitive
                                </span>
                            </span>
                            fitness events
                        </h2>
                        <p className="font-medium text-gray-400 text-base md:text-lg tracking-wide leading-relaxed">
                            Experience cutting-edge performance tracking and real-time competition across India's major cities
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {competitionFeatures.map((feature, index) => {
                            const IconComponent = feature.icon;
                            return (
                                <Card key={index} className="bg-black border border-gray-800 rounded-3xl hover:border-orange-400 transition-all duration-300">
                                    <CardContent className="p-6 md:p-8">
                                        <div className="w-12 h-12 bg-orange-400 rounded-2xl flex items-center justify-center mb-6">
                                            <IconComponent className="w-6 h-6 text-black" />
                                        </div>
                                        <h3 className="font-bold text-white text-xl md:text-2xl tracking-tight mb-4">
                                            {feature.title}
                                        </h3>
                                        <p className="font-medium text-gray-400 text-sm md:text-base tracking-wide leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Competition Formats Section */}
            <section className="w-full py-20 md:py-24 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                            <Trophy className="w-4 h-4 text-orange-400" />
                            <span className="font-medium text-orange-400 text-sm tracking-wide">Competition Formats</span>
                        </div>
                        <h2 className="font-black text-white text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-6">
                            Two Unique Formats
                        </h2>
                        <p className="font-medium text-gray-400 text-base md:text-lg tracking-wide leading-relaxed max-w-2xl mx-auto">
                            Designed to test complete athletic performance across running and strength disciplines
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
                        {competitionFormats.map((format, index) => (
                            <Card key={index} className="bg-black border border-gray-800 rounded-3xl hover:border-orange-400 transition-all duration-300 overflow-hidden">
                                <CardContent className="p-8 md:p-10">
                                    <div className="w-16 h-16 bg-orange-400 text-black flex items-center justify-center rounded-2xl mb-6 text-3xl font-black">
                                        {format.icon}
                                    </div>
                                    <h3 className="font-black text-white text-2xl md:text-3xl tracking-tight mb-4">
                                        {format.title}
                                    </h3>
                                    <p className="font-medium text-gray-400 text-base tracking-wide leading-relaxed mb-8">
                                        {format.description}
                                    </p>
                                    <Button 
                                        onClick={() => window.location.href = format.learnMoreLink}
                                        className="w-full md:w-auto px-8 py-3 rounded-[20px] border border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black transition-all duration-300 font-medium tracking-wide flex items-center justify-center gap-2"
                                    >
                                        Learn More
                                        <ArrowRight className="w-5 h-5" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="w-full py-20 md:py-24 border-t border-gray-800 bg-black">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                                <Zap className="w-4 h-4 text-orange-400" />
                                <span className="font-medium text-orange-400 text-sm tracking-wide">How It Works</span>
                            </div>
                            <h2 className="font-black text-white text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-6">
                                Join the Competition
                            </h2>
                        </div>

                        <div className="space-y-8">
                            {[
                                { step: "01", title: "Register", description: "Sign up as an athlete or join a club. Complete your profile with your fitness background and preferences." },
                                { step: "02", title: "Choose Your Event", description: "Select from upcoming city championships in Delhi, Mumbai, or Bangalore. Register for your preferred competition format." },
                                { step: "03", title: "Compete", description: "Participate in the hybrid fitness challenge combining running and strength events. Track your performance in real-time." },
                                { step: "04", title: "Advance", description: "Top performers advance to city championships. City champions compete in the National Finale for ultimate glory." },
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-6 p-6 border border-gray-800 rounded-2xl hover:border-orange-400 transition-all duration-300">
                                    <div className="w-16 h-16 bg-orange-400 text-black flex items-center justify-center rounded-2xl flex-shrink-0 font-black text-xl">
                                        {item.step}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-white text-xl md:text-2xl tracking-tight mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="font-medium text-gray-400 text-base tracking-wide leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <Button 
                                onClick={() => window.location.href = '/upcoming-events'}
                                className="px-8 py-3 bg-orange-400 text-black rounded-[20px] hover:bg-orange-300 transition-colors duration-300 font-bold text-base tracking-wide"
                            >
                                Register Now
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full py-20 md:py-24 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="bg-black border border-orange-400 rounded-3xl p-8 md:p-12">
                            <h2 className="font-black text-white text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-6">
                                Ready to Compete?
                            </h2>
                            <p className="font-medium text-gray-400 text-base md:text-lg tracking-wide leading-relaxed mb-8 max-w-2xl mx-auto">
                                Join thousands of athletes competing in India's premier fitness championship. Register now and start your journey to the National Finale.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button 
                                    onClick={() => window.location.href = '/upcoming-events'}
                                    className="px-8 py-3 bg-orange-400 text-black rounded-[20px] hover:bg-orange-300 transition-colors duration-300 font-bold text-base tracking-wide"
                                >
                                    View Upcoming Events
                                </Button>
                                <Button 
                                    onClick={() => window.location.href = '/auth/signup'}
                                    className="px-8 py-3 border border-orange-400 text-orange-400 rounded-[20px] hover:bg-orange-400 hover:text-black transition-all duration-300 font-medium text-base tracking-wide"
                                >
                                    Create Account
                                </Button>
                            </div>
                            <p className="mt-6 text-gray-500 text-sm tracking-wide">
                                * Open to athletes 18+ with valid ID. Registration non-transferable.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
