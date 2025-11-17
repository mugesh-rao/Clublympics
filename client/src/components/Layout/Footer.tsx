import React from "react";
import { Separator } from "../ui/separator";
import { Instagram, Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo3 } from "../../asset";

export const Footer = (): JSX.Element => {
  // Competition links data
  const competitionLinks = [
    { name: "Race Format", href: "/race-format" },
    { name: "League Format", href: "/league-format" },
    { name: "Rules & Regulations", href: "/rules-regulations" },
  ];

  // Events links data
  const eventsLinks = [
    { name: "Upcoming Events", href: "/upcoming-events" },
    { name: "Leaderboards", href: "/leaderboards" },
    { name: "Territory Marking", href: "/leaderboards" },
  ];

  // Legal links data
  const legalLinks = [
    { name: "Terms & Conditions", href: "/terms-conditions" },
    { name: "Privacy Policy", href: "/privacy-policy" },
  ];

  // Support links data
  const supportLinks = [
    { name: "Contact Us", href: "/contact-us" },
    { name: "Sponsor Inquiry", href: "/sponsors" },
    { name: "Admin Panel", href: "/admin" },
  ];

  // Social links with icons
  const socialLinks = [
    { name: "Facebook", href: "https://www.facebook.com/clublympics/", icon: Facebook },
    { name: "Instagram", href: "https://www.instagram.com/clublympics/", icon: Instagram },
    { name: "Twitter", href: "https://x.com/clublympics", icon: Twitter },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/clublympics/", icon: Linkedin },
  ];

  return (
    <footer className="w-full bg-black py-16 md:py-20 border-t border-solid  border-orange-400">
      <div className="container max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Premium Brand Section */}
          <div className="col-span-1 md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center">
                <img className="h-8 w-8" alt="Clublympics Logo" src={Logo3} />
              </div>
              <span className="font-bold text-white text-2xl tracking-[-0.32px]">Clublympics</span>
            </div>
            <p className="font-medium text-white text-base tracking-[-0.28px] leading-relaxed opacity-70 mb-8">
              India’s first club-exclusive hybrid fitness race league, combining running and strength. Fitness communities from across the country are coming together to compete in this exclusive championship.
            </p>
            {/* Premium Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                <span className="font-medium text-sm tracking-[-0.24px]">info@clublympics.in</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span className="font-medium text-sm tracking-[-0.24px]">+917977947530</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <MapPin className="w-4 h-4" />
                <span className="font-medium text-sm tracking-[-0.24px]">Delhi • Mumbai • Bangalore</span>
              </div>
            </div>
          </div>

          {/* Premium Navigation Links Grid */}
          <div className="col-span-1 md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Competition links */}
            <div>
              <h3 className="font-semibold text-white text-base tracking-[-0.28px] mb-6">Competition</h3>
              <nav>
                <ul className="space-y-4">
                  {competitionLinks.map((link, index) => (
                    <li key={`competition-${index}`}>
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-white font-medium text-sm tracking-[-0.24px] transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Events links */}
            <div>
              <h3 className="font-semibold text-white text-base tracking-[-0.28px] mb-6">Events</h3>
              <nav>
                <ul className="space-y-4">
                  {eventsLinks.map((link, index) => (
                    <li key={`events-${index}`}>
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-white font-medium text-sm tracking-[-0.24px] transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Legal links */}
            <div>
              <h3 className="font-semibold text-white text-base tracking-[-0.28px] mb-6">Legal</h3>
              <nav>
                <ul className="space-y-4">
                  {legalLinks.map((link, index) => (
                    <li key={`legal-${index}`}>
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-white font-medium text-sm tracking-[-0.24px] transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Support links */}
            <div>
              <h3 className="font-semibold text-white text-base tracking-[-0.28px] mb-6">Support</h3>
              <nav>
                <ul className="space-y-4">
                  {supportLinks.map((link, index) => (
                    <li key={`support-${index}`}>
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-white font-medium text-sm tracking-[-0.24px] transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/* Premium Footer Bottom Section */}
        <div className="pt-8 border-t border-solid border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/60 font-medium text-sm tracking-[-0.24px]">
              © 2025 Clublympics. All rights reserved.
            </p>
            
            {/* Premium Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={`social-${index}`}
                    href={link.href}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                    aria-label={link.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
