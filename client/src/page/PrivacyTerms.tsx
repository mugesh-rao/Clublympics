import { Shield, FileText, Lock, Eye } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const PrivacyTerms = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="w-full py-20 relative overflow-hidden border-b border-gray-800">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
              <Shield className="w-4 h-4 text-orange-400" />
              <span className="font-bold text-orange-400 text-sm tracking-wide">Legal Information</span>
            </div>
            <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
              PRIVACY & TERMS
            </h1>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Your privacy and security are important to us. Please review our policies carefully.
            </p>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="w-full py-20 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <Tabs defaultValue="privacy">
            <TabsList className="w-full mb-12 justify-center bg-black border border-orange-400">
              <TabsTrigger value="privacy" className="flex items-center gap-2 data-[state=active]:bg-orange-400 data-[state=active]:text-white text-gray-400 hover:text-orange-400 font-bold tracking-wide">
                <Shield className="w-4 h-4" />
                Privacy Policy
              </TabsTrigger>
              <TabsTrigger value="terms" className="flex items-center gap-2 data-[state=active]:bg-orange-400 data-[state=active]:text-white text-gray-400 hover:text-orange-400 font-bold tracking-wide">
                <FileText className="w-4 h-4" />
                Terms & Conditions
              </TabsTrigger>
            </TabsList>

            {/* Privacy Policy */}
            <TabsContent value="privacy">
              <div className="space-y-8">
                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-orange-400/10 rounded-full flex items-center justify-center border border-orange-400/20">
                        <Eye className="w-6 h-6 text-orange-400" />
                      </div>
                      <h2 className="font-black text-white text-2xl tracking-tight">Information We Collect</h2>
                    </div>
                    <div className="space-y-4 text-white">
                      <p className="font-medium text-base tracking-wide leading-relaxed">
                        <strong className="text-orange-400">Personal Information:</strong> When you register for Clublympics, we collect your name, email address, date of birth, gender, phone number, and city of residence.
                      </p>
                      <p className="font-medium text-base tracking-wide leading-relaxed">
                        <strong className="text-orange-400">Performance Data:</strong> We record your race times, rankings, penalties, and other competition-related metrics.
                      </p>
                      <p className="font-medium text-base tracking-wide leading-relaxed">
                        <strong className="text-orange-400">Usage Data:</strong> We collect information about how you interact with our website, including pages visited, time spent, and device information.
                      </p>
                      <p className="font-medium text-base tracking-wide leading-relaxed">
                        <strong className="text-orange-400">Photos & Videos:</strong> Event photography and videography may capture your participation. These may be used for promotional purposes.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-orange-400/10 rounded-full flex items-center justify-center border border-orange-400/20">
                        <Lock className="w-6 h-6 text-orange-400" />
                      </div>
                      <h2 className="font-black text-white text-2xl tracking-tight">How We Use Your Information</h2>
                    </div>
                    <div className="space-y-3">
                      {[
                        "Process your event registrations and manage your participation",
                        "Display your results on public leaderboards and certificates",
                        "Send you event reminders, updates, and important notifications",
                        "Improve our services and user experience",
                        "Comply with legal obligations and enforce our terms",
                        "Analyze trends and gather insights about our community",
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-6 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                          <p className="font-medium text-white text-base tracking-wide leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="font-black text-white text-2xl tracking-tight mb-6">Data Sharing & Disclosure</h2>
                    <div className="space-y-4 text-white">
                      <p className="font-medium text-base tracking-wide leading-relaxed">
                        We do <strong className="text-orange-400">not</strong> sell your personal information to third parties. However, we may share your data in the following circumstances:
                      </p>
                      <div className="space-y-3">
                        {[
                          "<strong class='text-orange-400'>Public Leaderboards:</strong> Your name, club affiliation, race times, and rankings are publicly displayed.",
                          "<strong class='text-orange-400'>Club Members:</strong> If you join a club, your basic profile information is visible to club members.",
                          "<strong class='text-orange-400'>Event Partners:</strong> We may share necessary information with event organizers, judges, and timing partners.",
                          "<strong class='text-orange-400'>Legal Requirements:</strong> We may disclose information when required by law or to protect our rights.",
                          "<strong class='text-orange-400'>Service Providers:</strong> We use trusted third-party services (email, storage, analytics) who process data on our behalf.",
                        ].map((item, index) => (
                          <p key={index} className="font-medium text-sm tracking-wide leading-relaxed" dangerouslySetInnerHTML={{ __html: item }} />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="font-black text-white text-2xl tracking-tight mb-6">Your Rights</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { title: "Access", desc: "Request a copy of your personal data" },
                        { title: "Correction", desc: "Update inaccurate or incomplete information" },
                        { title: "Deletion", desc: "Request deletion of your account and data" },
                        { title: "Opt-Out", desc: "Unsubscribe from marketing communications" },
                        { title: "Portability", desc: "Receive your data in a structured format" },
                        { title: "Object", desc: "Object to certain data processing activities" },
                      ].map((right, index) => (
                        <div key={index} className="bg-black rounded-2xl p-4 border border-orange-400 hover:border-orange-400 transition-all">
                          <h3 className="font-bold text-white text-lg tracking-tight mb-2">{right.title}</h3>
                          <p className="font-medium text-gray-400 text-sm tracking-wide">{right.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="font-black text-white text-2xl tracking-tight mb-6">Data Security</h2>
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed mb-4">
                      We implement industry-standard security measures to protect your data, including:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {["Encryption in transit and at rest", "Secure authentication (OTP-based)", "Regular security audits"].map((measure, index) => (
                        <div key={index} className="bg-black rounded-xl p-4 text-center border border-orange-400 hover:border-orange-400 transition-all">
                          <p className="font-medium text-white text-sm tracking-wide">{measure}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="font-black text-white text-2xl tracking-tight mb-6">Cookie Policy</h2>
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed">
                      We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content. You can control cookie preferences through your browser settings.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-black border border-orange-400 rounded-3xl">
                  <CardContent className="p-8 text-white text-center">
                    <p className="font-medium text-white text-base tracking-wide leading-relaxed mb-4">
                      For privacy-related questions or to exercise your rights, contact us at:
                    </p>
                    <p className="font-bold text-orange-400 text-lg tracking-wide">privacy@clublympics.com</p>
                    <p className="font-medium text-gray-400 text-sm tracking-wide mt-4">
                      Last Updated: November 2025
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Terms & Conditions */}
            <TabsContent value="terms">
              <div className="space-y-8">
                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">1. Acceptance of Terms</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">
                      By accessing and using the Clublympics platform, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">2. Eligibility</h2>
                    <div className="space-y-3">
                      {[
                        "You must be at least 18 years old to register and participate",
                        "You must provide accurate and truthful information during registration",
                        "You must have valid government-issued photo identification",
                        "You agree to comply with all competition rules and regulations",
                        "Medical fitness for participation is your responsibility",
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-6 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                          <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">3. Registration & Participation</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px] mb-4">
                      All event registrations are subject to the following terms:
                    </p>
                    <div className="space-y-3">
                      {[
                        "Registrations are non-transferable and non-refundable",
                        "You may only compete in the category matching your age and gender",
                        "You may represent only one club per season",
                        "You agree to abide by all event rules, decisions of judges, and code of conduct",
                        "Late arrivals or no-shows forfeit their participation rights",
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-6 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                          <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">4. Liability Waiver</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px] mb-4">
                      By participating in Clublympics events, you acknowledge and agree:
                    </p>
                    <div className="bg-orange-400/10 border-l-4 border-orange-400 p-4 rounded-r-2xl">
                      <p className="font-medium text-white text-sm tracking-[-0.24px] leading-[20px]">
                        <strong>Important:</strong> You participate at your own risk. Clublympics, its organizers, sponsors, and partners are not liable for any injuries, accidents, or health issues arising from your participation. You waive all claims against us for such incidents.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">5. Intellectual Property</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px] mb-4">
                      All content on the Clublympics platform (logos, text, images, videos) is protected by copyright and trademark laws:
                    </p>
                    <div className="space-y-3">
                      {[
                        "You may not reproduce, distribute, or modify our content without permission",
                        "Event photos/videos remain property of Clublympics and may be used for promotional purposes",
                        "Your results and leaderboard placements may be publicly displayed and shared",
                        "Certificates generated are for personal use only",
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-6 bg-orange-400 rounded-lg flex-shrink-0 mt-1"></div>
                          <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">6. Code of Conduct</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px] mb-4">
                      You agree to uphold the following standards:
                    </p>
                    <div className="space-y-2">
                      {[
                        "Demonstrate respect and sportsmanship toward all participants, officials, and spectators",
                        "Refrain from abusive language, harassment, or discriminatory behavior",
                        "Compete fairly without cheating or performance-enhancing substances",
                        "Follow all safety instructions and guidelines",
                        "Respect event property and equipment",
                      ].map((item, index) => (
                        <p key={index} className="font-medium text-white text-sm tracking-[-0.24px] leading-[20px]">
                          • {item}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">7. Termination</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">
                      We reserve the right to suspend or terminate your account and participation for violations of these terms, unsportsmanlike conduct, or any behavior that compromises the integrity of our events. Such decisions are final and non-appealable.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">8. Changes to Terms</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">
                      We may update these Terms and Conditions from time to time. Continued use of our platform after changes constitutes acceptance of the updated terms. We will notify users of significant changes via email or website notice.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl border border border-orange-400">
                  <CardContent className="p-8">
                    <h2 className="font-medium text-white text-2xl tracking-[-0.32px] mb-6">9. Governing Law</h2>
                    <p className="font-medium text-white text-base tracking-[-0.28px] leading-[24px]">
                      These Terms and Conditions are governed by the laws of India. Any disputes arising from these terms or your use of Clublympics shall be subject to the exclusive jurisdiction of courts in [City], India.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-black rounded-3xl">
                  <CardContent className="p-8 text-white text-center">
                    <p className="font-medium text-base tracking-[-0.28px] leading-[24px] mb-4">
                      For questions about these Terms & Conditions, contact us at:
                    </p>
                    <p className="font-medium text-lg tracking-[-0.32px]">legal@clublympics.com</p>
                    <p className="font-medium text-gray-400 text-sm tracking-wide mt-4">
                      Last Updated: November 2025
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyTerms;
