import { CheckCircle2, AlertCircle, Shield, Scale } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const RulesRegulations = () => {
  const eligibilityCriteria = [
    "Must be 18 years or older on the date of the event",
    "Valid government-issued photo ID required for verification",
    "Medical fitness certificate recommended for participation",
    "Registration is non-transferable between athletes",
    "Each athlete can register for one category only (Men/Women)",
  ];

  const competitionRules = [
    {
      title: "Race Format",
      rules: [
        "1.5 km Run → Indian Club Swings → KB Snatch-to-Press → Dumbbell Thrusters → 1.5 km Run",
        "All exercises must be completed with proper form as judged",
        "Minimum rep requirements apply for each strength station",
        "Time starts at the first whistle and ends upon crossing the finish line",
      ],
    },
    {
      title: "Penalties",
      rules: [
        "Incorrect form: +30 seconds per violation",
        "Skipped exercise: Disqualification",
        "Early start: +1 minute penalty",
        "Outside assistance: Disqualification",
      ],
    },
    {
      title: "Equipment",
      rules: [
        "All equipment provided by event organizers",
        "Personal equipment not permitted",
        "Athletes must wear proper athletic attire",
        "Running shoes mandatory (no barefoot running)",
      ],
    },
  ];

  const clubRules = [
    "Clubs must register officially before athletes can join",
    "Minimum 5 members required to form a club",
    "Athletes can only represent one club per season",
    "Club points are cumulative across all city events",
    "Clubs must have a registered captain and contact person",
  ];

  const judgingAppeals = [
    "One judge assigned per lane for form verification",
    "Appeals must be filed within 15 minutes of race completion",
    "Appeals are reviewed by a panel of 3 senior judges",
    "Decision of the appeals panel is final and binding",
    "Video evidence will be considered when available",
  ];

  return (
    <div className="bg-black min-h-screen text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="w-full py-20 relative overflow-hidden border-b border-gray-800">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
              <Scale className="w-4 h-4 text-orange-400" />
              <span className="font-bold text-orange-400 text-sm tracking-wide">Official Guidelines</span>
            </div>
            <h1 className="font-black text-white text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
              RULES & REGULATIONS
            </h1>
            <p className="font-medium text-gray-300 text-base md:text-lg tracking-wide leading-relaxed max-w-3xl mx-auto mb-8">
              Fair play, safety, and competitive integrity are at the heart of Clublympics. Please read and understand all rules before participating.
            </p>
          </div>
        </div>
      </section>

      {/* Premium Eligibility Section */}
      <section className="w-full py-16 md:py-24 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-400/10 rounded-2xl border-2 border-orange-400/20">
              <CheckCircle2 className="w-7 h-7 text-orange-400" />
            </div>
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
              Eligibility Criteria
            </h2>
          </div>

          <Card className="bg-black border border-orange-400 rounded-3xl">
            <CardContent className="p-8">
              <div className="space-y-5">
                {eligibilityCriteria.map((criterion, index) => (
                  <div key={index} className="flex items-start gap-5 p-5 rounded-2xl border border-orange-400 hover:border-orange-400 transition-all">
                    <div className="w-2 h-8 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed">
                      {criterion}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Premium Competition Rules */}
      <section className="w-full py-16 md:py-24 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-400/10 rounded-2xl border-2 border-orange-400/20">
              <Scale className="w-7 h-7 text-orange-400" />
            </div>
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
              Competition Rules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {competitionRules.map((section, index) => (
              <Card key={index} className="bg-black border border-orange-400 rounded-3xl hover:border-orange-400 transition-all group">
                <CardContent className="p-8">
                  <h3 className="font-black text-white text-xl tracking-tight leading-tight mb-6 group-hover:text-orange-400 transition-colors">
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {section.rules.map((rule, ruleIndex) => (
                      <div key={ruleIndex} className="flex items-start gap-4">
                        <CheckCircle2 className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                        <p className="font-medium text-white text-base tracking-wide leading-relaxed opacity-80">
                          {rule}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Club Points System */}
      <section className="w-full py-16 md:py-24 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-400/10 rounded-2xl border-2 border-orange-400/20">
              <Shield className="w-7 h-7 text-orange-400" />
            </div>
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
              Club Registration & Points
            </h2>
          </div>

          <Card className="bg-black border border-orange-400 rounded-3xl">
            <CardContent className="p-8">
              <div className="space-y-5">
                {clubRules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-5 p-5 rounded-2xl border border-orange-400 hover:border-orange-400 transition-all">
                    <div className="w-2 h-8 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Premium Judging & Appeals */}
      <section className="w-full py-16 md:py-24 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-400/10 rounded-2xl border-2 border-orange-400/20">
              <AlertCircle className="w-7 h-7 text-orange-400" />
            </div>
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
              Judging & Appeals Process
            </h2>
          </div>

          <Card className="bg-black border border-orange-400 rounded-3xl">
            <CardContent className="p-8">
              <div className="space-y-5">
                {judgingAppeals.map((rule, index) => (
                  <div key={index} className="flex items-start gap-5 p-5 rounded-2xl border-2 border-orange-400 hover:border-orange-400 transition-all">
                    <div className="w-2 h-8 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Premium Safety Guidelines */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-bold text-black text-2xl md:text-4xl lg:text-5xl tracking-[-0.80px] leading-tight mb-4">
              Safety Guidelines
            </h2>
            <p className="font-medium text-black text-base md:text-lg tracking-[-0.32px] leading-relaxed opacity-60 max-w-3xl mx-auto">
              Your safety is our top priority. Follow these guidelines for a secure experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:border-[#144796] transition-all group">
              <CardContent className="p-8">
                <h3 className="font-bold text-black text-xl tracking-[-0.32px] leading-tight mb-6 group-hover:text-[#144796] transition-colors">
                  Before the Event
                </h3>
                <div className="space-y-4">
                  {[
                    "Complete health screening questionnaire",
                    "Warm up adequately before the race starts",
                    "Stay hydrated (water stations provided)",
                    "Report any injuries or conditions to medical staff",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-xl border border-solid border-[#e8e8e8]">
                      <CheckCircle2 className="w-5 h-5 text-[#144796] flex-shrink-0 mt-0.5" />
                      <p className="font-medium text-black text-base tracking-[-0.24px] leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:border-[#144796] transition-all group">
              <CardContent className="p-8">
                <h3 className="font-bold text-black text-xl tracking-[-0.32px] leading-tight mb-6 group-hover:text-[#144796] transition-colors">
                  During the Event
                </h3>
                <div className="space-y-4">
                  {[
                    "Listen to your body - stop if you feel unwell",
                    "Medical staff available at all stations",
                    "Emergency exits clearly marked",
                    "Report any unsafe conditions immediately",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-xl border border-solid border-[#e8e8e8]">
                      <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="font-medium text-black text-base tracking-[-0.24px] leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Premium Disqualification */}
      <section className="w-full py-16 md:py-24 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
              Grounds for Disqualification
            </h2>
            <p className="font-medium text-gray-300 text-base md:text-lg tracking-wide leading-relaxed max-w-3xl mx-auto">
              Violations that may result in immediate disqualification
            </p>
          </div>

          <Card className="bg-black border border-orange-400 rounded-3xl">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  "Use of performance-enhancing substances",
                  "Providing false information during registration",
                  "Unsportsmanlike conduct or verbal abuse",
                  "Physical altercation with other participants",
                  "Ignoring safety instructions from officials",
                  "Attempting to gain unfair advantage",
                  "Tampering with equipment or results",
                  "Participating in wrong age/gender category",
                ].map((violation, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl border-2 border-orange-400 hover:border-orange-400 transition-all">
                    <div className="w-6 h-6 bg-orange-400/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-orange-400 font-black text-xs">✕</span>
                    </div>
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed">
                      {violation}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Premium Code of Conduct */}
      <section className="w-full py-16 md:py-24 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-black text-white text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
              Code of Conduct
            </h2>
            <p className="font-medium text-gray-300 text-base md:text-lg tracking-wide leading-relaxed max-w-3xl mx-auto">
              All participants, coaches, and spectators are expected to uphold the spirit of fair play and respect
            </p>
          </div>

          <div className="bg-orange-400 rounded-3xl p-8 md:p-12 text-white text-center">
            <div className="max-w-4xl mx-auto">
              <Shield className="w-12 h-12 mx-auto mb-6 text-white/80" />
              <p className="font-medium text-white text-lg md:text-xl tracking-wide leading-relaxed mb-6">
                "By registering for Clublympics, you agree to abide by all rules and regulations outlined above.
                Violations may result in penalties, disqualification, or ban from future events.
                Let's compete with integrity and celebrate fitness together!"
              </p>
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-orange-400/20">
                <span className="font-black text-white text-sm tracking-widest uppercase">Clublympics Sportsmanship Pledge</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RulesRegulations;
