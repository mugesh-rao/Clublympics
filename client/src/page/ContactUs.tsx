import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select } from '../components/ui/select';

const ContactUs = () => {
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        purpose: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.id || e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        
    
    };

    const contactInfo = [
        {
            icon: Phone,
            title: "Phone",
            detail: "+91 (80) 1234-5678",
            subtitle: "Mon-Fri, 9AM-6PM IST"
        },
        {
            icon: Mail,
            title: "Email",
            detail: "info@clublympics.in",
            subtitle: "We'll respond within 24 hours"
        },
        {
            icon: MapPin,
            title: "Headquarters",
            detail: "123 Fitness Street",
            subtitle: "Bangalore, Karnataka 560001"
        }
    ];

    const eventCities = [
        { city: "Delhi", nextEvent: "March 2025", status: "Registrations Open" },
        { city: "Mumbai", nextEvent: "April 2025", status: "Registrations Open" },
        { city: "Bangalore", nextEvent: "May 2025", status: "Registrations Open" },
        { city: "National Finale", nextEvent: "June 2025", status: "Coming Soon", highlight: true }
    ];
    return (
        <div className="bg-black min-h-screen text-white">
            <Navigation />
            
            {/* Hero Section */}
            <section className="w-full py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black to-black/90"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
                            <Mail className="w-4 h-4 text-orange-400" />
                            <span className="font-medium text-orange-400 text-sm tracking-wide">Contact Our Team</span>
                        </div>
                        <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                            Get in Touch
                        </h1>
                        <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed">
                            Have questions about Clublympics events, registration, or sponsorship opportunities?<br className="hidden md:block" /> Our team is here to help you join the ultimate fitness competition.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Cards Section */}
            <section className="w-full py-12 md:py-16">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {contactInfo.map((item, index) => (
                            <Card key={index} className="bg-black border border-gray-800 hover:border-orange-400 transition-all group">
                                <CardContent className="p-8 text-center">
                                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-orange-400/10 border-2 border-orange-400/20 flex items-center justify-center group-hover:bg-orange-400 group-hover:scale-110 transition-all">
                                        <item.icon className="w-7 h-7 text-orange-400 group-hover:text-black transition-colors" />
                                    </div>
                                    <h3 className="font-bold text-white text-lg tracking-wide mb-2">{item.title}</h3>
                                    <p className="font-medium text-white text-base tracking-wide mb-1">{item.detail}</p>
                                    <p className="font-medium text-gray-400 text-sm tracking-wide">{item.subtitle}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="w-full py-12 md:py-16 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <Card className="bg-black border border-gray-800">
                                <CardContent className="p-8 md:p-12">
                                    <div className="mb-8">
                                        <h2 className="font-black text-white text-2xl md:text-3xl tracking-tight mb-3">Send us a Message</h2>
                                        <p className="font-medium text-gray-300 text-base tracking-wide">We'll get back to you within 24 hours</p>
                                    </div>
                                    
                                    {submitted ? (
                                        <div className="py-12 text-center">
                                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-orange-400/10 border-2 border-orange-400/20 flex items-center justify-center">
                                                <CheckCircle className="w-10 h-10 text-orange-400" />
                                            </div>
                                            <h3 className="font-black text-white text-2xl tracking-tight mb-3">Message Sent!</h3>
                                            <p className="font-medium text-gray-300 text-base tracking-wide">Thank you for reaching out. We'll respond soon.</p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <label htmlFor="name" className="block font-medium text-white text-sm tracking-wide mb-2">
                                                        Full Name *
                                                    </label>
                                                    <Input
                                                        type="text"
                                                        id="name"
                                                        required
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        placeholder="Enter your name"
                                                        className="h-12 bg-black border-gray-800 text-white focus:border-orange-400"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="email" className="block font-medium text-white text-sm tracking-wide mb-2">
                                                        Email Address *
                                                    </label>
                                                    <Input
                                                        type="email"
                                                        id="email"
                                                        required
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder="Enter your email"
                                                        className="h-12 bg-black border-gray-800 text-white focus:border-orange-400"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label htmlFor="purpose" className="block font-medium text-white text-sm tracking-wide mb-2">
                                                    Purpose *
                                                </label>
                                                <Select 
                                                    id="purpose" 
                                                    name="purpose"
                                                    required 
                                                    value={formData.purpose}
                                                    onChange={handleChange}
                                                    className="h-12 bg-black border-gray-800 text-white focus:border-orange-400"
                                                >
                                                    <option value="" className="bg-black">Select purpose</option>
                                                    <option value="registration" className="bg-black">Event Registration</option>
                                                    <option value="sponsorship" className="bg-black">Sponsorship Inquiry</option>
                                                    <option value="club" className="bg-black">Club Registration</option>
                                                    <option value="general" className="bg-black">General Question</option>
                                                    <option value="media" className="bg-black">Media Inquiry</option>
                                                </Select>
                                                </div>
                                            <div>
                                                <label htmlFor="message" className="block font-medium text-white text-sm tracking-wide mb-2">
                                                    Message *
                                                </label>
                                                <textarea
                                                    id="message"
                                                    required
                                                    rows={6}
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 rounded-[20px] border border-gray-800 bg-black focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 font-medium text-white text-base tracking-wide transition-all"
                                                    placeholder="Tell us how we can help you..."
                                                ></textarea>
                                            </div>
                                            <Button
                                                type="submit"
                                                disabled={submitting}
                                                className="w-full bg-orange-400 text-black rounded-[20px] h-14 hover:bg-orange-300 font-bold text-base tracking-wide flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <Send className="w-5 h-5" />
                                                {submitting ? 'Sending...' : 'Send Message'}
                                            </Button>
                                        </form>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Event Cities */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card className="bg-black border border-orange-400">
                                <CardContent className="p-8">
                                    <h2 className="font-black text-white text-xl tracking-tight mb-6">Upcoming Events</h2>
                                    <div className="space-y-4">
                                        {eventCities.map((event, index) => (
                                            <div key={index} className={`p-4 rounded-2xl border ${event.highlight ? 'border-orange-400 bg-orange-400/10' : 'border-gray-800 bg-black'}`}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="font-bold text-white text-base tracking-wide">{event.city}</span>
                                                    {event.highlight && (
                                                        <span className="px-3 py-1 bg-orange-400 text-black text-xs rounded-full font-bold">Featured</span>
                                                    )}
                                                </div>
                                                <p className="font-medium text-gray-300 text-sm tracking-wide mb-2">{event.nextEvent}</p>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                                    <span className="font-medium text-gray-400 text-xs tracking-wide">{event.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Map Placeholder */}
                            <Card className="bg-black border border-gray-800">
                                <CardContent className="p-8">
                                    <h3 className="font-black text-white text-lg tracking-wide mb-4">Our Locations</h3>
                                    <div className="aspect-square w-full bg-black rounded-2xl border border-gray-800 flex items-center justify-center">
                                        <div className="text-center">
                                            <MapPin className="w-12 h-12 mx-auto mb-3 text-orange-400" />
                                            <p className="font-medium text-gray-300 text-sm tracking-wide">Interactive Map</p>
                                            <p className="font-medium text-gray-400 text-xs tracking-wide mt-1">Delhi • Mumbai • Bangalore</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ContactUs;
