import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Target, Award } from 'lucide-react';

const RaceFormat = () => {
    const raceStages = [
        {
            stage: 1,
            title: "1.5km Run",
            description: "Start with a 1.5 kilometer run to establish your baseline time and test your endurance.",
            icon: "🏃",
            details: "Timed run with checkpoint tracking. Pace yourself for the strength events ahead."
        },
        {
            stage: 2,
            title: "Indian Club Swings",
            description: "Perform controlled Indian Club Swings testing shoulder stability and core strength.",
            icon: "🏋️",
            details: "25 reps per arm with proper form. Judges will score technique and completion."
        },
        {
            stage: 3,
            title: "KB Snatch-to-Press",
            description: "Complex movement combining power and coordination with kettlebell.",
            icon: "💪",
            details: "15 reps total. Weight varies by category. Form penalties apply for improper technique."
        },
        {
            stage: 4,
            title: "Dumbbell Thrusters",
            description: "Full-body movement combining squat and press for maximum metabolic demand.",
            icon: "🔥",
            details: "20 reps total. Weight varies by category. Must reach full depth and extension."
        },
        {
            stage: 5,
            title: "1.5km Run",
            description: "Final run to the finish line with accumulated fatigue from strength events.",
            icon: "🏁",
            details: "Same 1.5km course as first run. Final time determines overall ranking."
        }
    ];

    const scoringRules = [
        {
            title: "Time-Based Scoring",
            description: "Fastest total completion time wins. Time starts at first run and ends at final run finish."
        },
        {
            title: "Form Penalties",
            description: "Judges assign penalties for improper form. Each penalty adds 10 seconds to total time."
        },
        {
            title: "Category Divisions",
            description: "Separate Men's and Women's categories with different weight requirements for strength events."
        },
        {
            title: "Judging System",
            description: "1 judge per lane with video backup. Appeals handled by admin panel review."
        }
    ];

    return (
        <div className="bg-black min-h-screen text-white">
            <Navigation />
            
            {/* Hero Section */}
            <section className="w-full py-16 md:py-24 relative overflow-hidden border-b border-gray-800">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                            <Target className="w-4 h-4 text-orange-400" />
                            <span className="font-bold text-orange-400 text-sm tracking-wide">Race Format</span>
                        </div>
                        <h1 className="font-black text-white text-3xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
                            Race Format
                        </h1>
                        <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
                            The ultimate test of fitness combining running and strength events.
                            Complete all stages in the fastest time to claim victory.
                        </p>
                    </div>
                </div>
            </section>

            {/* Race Stages */}
            <section className="w-full py-16 md:py-24 border-b border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16 md:mb-20">
                        <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">Competition Stages</h2>
                        <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                            Five challenging stages designed to test complete athletic performance
                        </p>
                    </div>
                    <div className="space-y-6 md:space-y-8">
                        {raceStages.map((stage) => (
                            <Card key={stage.stage} className="overflow-hidden bg-black border border-gray-800 hover:border-orange-400 transition-all group">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        <div className="w-full md:w-40 bg-orange-400 text-black flex items-center justify-center p-6 md:p-8">
                                            <div className="text-center">
                                                <div className="text-4xl md:text-5xl mb-3">{stage.icon}</div>
                                                <div className="text-sm md:text-base font-black tracking-widest uppercase">Stage {stage.stage}</div>
                                            </div>
                                        </div>
                                        <div className="flex-1 p-6 md:p-8">
                                            <h3 className="font-black text-white text-xl md:text-2xl tracking-tight mb-3">{stage.title}</h3>
                                            <p className="font-medium text-gray-300 text-base leading-relaxed mb-5">{stage.description}</p>
                                            <div className="bg-orange-400/10 rounded-xl p-5 border border-orange-400/20">
                                                <p className="font-medium text-white text-sm tracking-wide">{stage.details}</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Scoring System */}
            <section className="w-full py-16 md:py-24 border-b border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16 md:mb-20">
                        <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">Scoring System</h2>
                        <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                            Fair and transparent scoring to ensure competitive integrity
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {scoringRules.map((rule, index) => (
                            <Card key={index} className="p-6 md:p-8 bg-black border border-gray-800 hover:border-orange-400 transition-all group">
                                <h3 className="font-black text-white text-lg md:text-xl tracking-tight mb-3 group-hover:text-orange-400 transition-colors">{rule.title}</h3>
                                <p className="font-medium text-gray-300 text-base leading-relaxed">{rule.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="w-full py-16 md:py-24 border-b border-gray-800">
                <div className="container mx-auto px-6">
                    <Card className="overflow-hidden bg-black border border-gray-800">
                        <CardContent className="p-8 md:p-12">
                            <div className="text-center mb-12">
                                <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">Weight Categories</h2>
                                <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                                    Separate categories for men and women with appropriate weights
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                <div>
                                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/10">
                                        <span className="font-black text-orange-400 text-sm tracking-widest uppercase">Men's Categories</span>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex justify-between p-5 rounded-xl border border-gray-800 hover:border-orange-400 transition-all">
                                            <span className="font-bold text-white text-base tracking-wide">KB Snatch-to-Press</span>
                                            <span className="font-black text-orange-400 text-lg">16kg</span>
                                        </div>
                                        <div className="flex justify-between p-5 rounded-xl border border-gray-800 hover:border-orange-400 transition-all">
                                            <span className="font-bold text-white text-base tracking-wide">Dumbbell Thrusters</span>
                                            <span className="font-black text-orange-400 text-lg">20kg</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/10">
                                        <span className="font-black text-orange-400 text-sm tracking-widest uppercase">Women's Categories</span>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex justify-between p-5 rounded-xl border border-gray-800 hover:border-orange-400 transition-all">
                                            <span className="font-bold text-white text-base tracking-wide">KB Snatch-to-Press</span>
                                            <span className="font-black text-orange-400 text-lg">12kg</span>
                                        </div>
                                        <div className="flex justify-between p-5 rounded-xl border border-gray-800 hover:border-orange-400 transition-all">
                                            <span className="font-bold text-white text-base tracking-wide">Dumbbell Thrusters</span>
                                            <span className="font-black text-orange-400 text-lg">15kg</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-12 text-center">
                                <div className="inline-flex items-center gap-2 px-5 py-3 border border-orange-400/20 bg-orange-400/10">
                                    <Award className="w-5 h-5 text-orange-400" />
                                    <span className="font-black text-orange-400 text-sm tracking-wide">Indian Club Swings: Same weight for all categories</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Tips Section */}
            <section className="w-full py-16 md:py-24">
                <div className="container mx-auto px-6 text-center">
                    <div className="text-center mb-16 md:mb-20">
                        <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">Race Strategy Tips</h2>
                        <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                            Expert advice to optimize your performance and achieve your best time
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        <div className="p-6 md:p-8 bg-black border-2 border-gray-800 hover:border-orange-400 transition-all group">
                            <div className="text-4xl md:text-5xl mb-4 group-hover:scale-110 transition-transform">⚡</div>
                            <h3 className="font-black text-white text-lg md:text-xl tracking-tight mb-3">Pace Yourself</h3>
                            <p className="font-medium text-gray-300 text-base leading-relaxed">
                                Don't go all out on the first run. Conserve energy for strength events and final run.
                            </p>
                        </div>
                        <div className="p-6 md:p-8 bg-black border-2 border-gray-800 hover:border-orange-400 transition-all group">
                            <div className="text-4xl md:text-5xl mb-4 group-hover:scale-110 transition-transform">🎯</div>
                            <h3 className="font-black text-white text-lg md:text-xl tracking-tight mb-3">Perfect Form</h3>
                            <p className="font-medium text-gray-300 text-base leading-relaxed">
                                Form penalties add time. Focus on proper technique over speed in strength events.
                            </p>
                        </div>
                        <div className="p-6 md:p-8 bg-black border-2 border-gray-800 hover:border-orange-400 transition-all group">
                            <div className="text-4xl md:text-5xl mb-4 group-hover:scale-110 transition-transform">💪</div>
                            <h3 className="font-black text-white text-lg md:text-xl tracking-tight mb-3">Train Transition</h3>
                            <p className="font-medium text-gray-300 text-base leading-relaxed">
                                Practice moving quickly between events. Transition time counts toward your total.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default RaceFormat;