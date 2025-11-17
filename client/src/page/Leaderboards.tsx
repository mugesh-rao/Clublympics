import { useState } from 'react';
import { Trophy, Medal, Map, Filter, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import Navigation from '../components/Layout/Navigation';
import { Footer } from '../components/Layout/Footer';

const Leaderboards = () => {
  const [activeTab, setActiveTab] = useState('clubs');
  const [cityFilter, setCityFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [seasonFilter, setSeasonFilter] = useState('2025-26');

  const clubLeaderboard = [
    { rank: 1, club: "Elite Fitness Warriors", city: "Delhi", points: 2450, logo: "🏆", color: "bg-orange-500" },
    { rank: 2, club: "Mumbai Powerhouse Titans", city: "Mumbai", points: 2380, logo: "⚡", color: "bg-purple-600" },

  ];

  const individualLeaderboard = [
    { rank: 1, name: "Arjun Malhotra", club: "Elite Fitness Warriors", city: "Delhi", time: "38:45", gender: "Male", photo: "👨" },
    { rank: 2, name: "Priya Sharma", club: "Mumbai Powerhouse Titans", city: "Mumbai", time: "39:22", gender: "Female", photo: "👩" },
    { rank: 3, name: "Rohan Patel", club: "Bangalore Iron Beasts", city: "Bangalore", time: "39:50", gender: "Male", photo: "👨" },
   
  ];

  const territories = [
    { city: "Delhi", club: "Elite Fitness Warriors", since: "Nov 1, 2025", color: "bg-orange-500" },

  ];

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-orange-400";
    if (rank === 2) return "bg-gray-400";
    if (rank === 3) return "bg-orange-600";
    return "bg-gray-800";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return rank;
  };

  const formatPoints = (points: number) => {
    return points.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const filteredClubLeaderboard = clubLeaderboard.filter(club => {
    if (cityFilter !== 'all' && club.city.toLowerCase() !== cityFilter) return false;
    return true;
  });

  const filteredIndividualLeaderboard = individualLeaderboard.filter(athlete => {
    if (cityFilter !== 'all' && athlete.city.toLowerCase() !== cityFilter) return false;
    if (genderFilter !== 'all' && athlete.gender.toLowerCase() !== genderFilter) return false;
    return true;
  });

  return (
    <div className="bg-black min-h-screen text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="w-full py-20 relative overflow-hidden border-b border-gray-800">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-orange-400/20 bg-orange-400/5">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>
              <span className="font-bold text-orange-400 text-sm tracking-wide">Live Rankings</span>
            </div>
            <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
              LEADERBOARDS & TERRITORY
            </h1>
            <p className="font-medium text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Track the top-performing clubs and athletes across all Clublympics events,<br className="hidden md:block" /> and see which clubs control each city territory
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="w-full py-4 border-y border-gray-800 bg-black">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-orange-400" />
              <span className="font-bold text-orange-400 text-sm tracking-wide">Filters:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <select 
                  value={cityFilter} 
                  onChange={(e) => setCityFilter(e.target.value)} 
                  className="appearance-none bg-black border border-orange-400 text-white rounded-lg px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/20 focus:border-orange-400"
                >
                  <option value="all" className="bg-black">All Cities</option>
                  <option value="delhi" className="bg-black">Delhi</option>
                  <option value="mumbai" className="bg-black">Mumbai</option>
                  <option value="bangalore" className="bg-black">Bangalore</option>
                  <option value="hyderabad" className="bg-black">Hyderabad</option>
                  <option value="chennai" className="bg-black">Chennai</option>
                  <option value="kolkata" className="bg-black">Kolkata</option>
                  <option value="pune" className="bg-black">Pune</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none text-orange-400" />
              </div>
              
              <div className="relative">
                <select 
                  value={genderFilter} 
                  onChange={(e) => setGenderFilter(e.target.value)} 
                  className="appearance-none bg-black border border-orange-400 text-white rounded-lg px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/20 focus:border-orange-400"
                >
                  <option value="all" className="bg-black">All Genders</option>
                  <option value="male" className="bg-black">Male</option>
                  <option value="female" className="bg-black">Female</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none text-orange-400" />
              </div>
              
              <div className="relative">
                <select 
                  value={seasonFilter} 
                  onChange={(e) => setSeasonFilter(e.target.value)} 
                  className="appearance-none bg-black border border-orange-400 text-white rounded-lg px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/20 focus:border-orange-400"
                >
                  <option value="2025-26" className="bg-black">Season 2025-26</option>
                  <option value="2024-25" className="bg-black">Season 2024-25</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none text-orange-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard Tabs */}
      <section className="w-full py-20 border-b border-gray-800">
        <div className="container mx-auto px-6">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-black border border-orange-400 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('clubs')}
                className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-lg transition-all font-bold tracking-wide ${
                  activeTab === 'clubs' 
                    ? 'bg-orange-400 text-black' 
                    : 'text-gray-400 hover:text-orange-400'
                }`}
              >
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Club Leaderboard</span>
                <span className="sm:hidden">Clubs</span>
              </button>
              <button
                onClick={() => setActiveTab('individual')}
                className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-lg transition-all font-bold tracking-wide ${
                  activeTab === 'individual' 
                    ? 'bg-orange-400 text-black' 
                    : 'text-gray-400 hover:text-orange-400'
                }`}
              >
                <Medal className="w-4 h-4" />
                <span className="hidden sm:inline">Individual Leaderboard</span>
                <span className="sm:hidden">Athletes</span>
              </button>
              <button
                onClick={() => setActiveTab('territory')}
                className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-lg transition-all font-bold tracking-wide ${
                  activeTab === 'territory' 
                    ? 'bg-orange-400 text-black' 
                    : 'text-gray-400 hover:text-orange-400'
                }`}
              >
                <Map className="w-4 h-4" />
                <span className="hidden sm:inline">Territory Map</span>
                <span className="sm:hidden">Territory</span>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'clubs' && (
            <Card className="bg-black border border-orange-400 rounded-3xl overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-orange-400 text-black">
                      <tr>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Rank</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Club</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">City</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClubLeaderboard.map((club, index) => (
                        <tr key={index} className="border-b border-gray-800 hover:bg-gray-900 transition-all">
                          <td className="px-4 md:px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className={`${getRankBadgeColor(club.rank)} w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm`}>
                                {getRankIcon(club.rank)}
                              </div>
                              {club.rank <= 3 && (
                                <Trophy className="w-4 h-4 text-orange-400" />
                              )}
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className={`${club.color} w-12 h-12 rounded-2xl flex items-center justify-center text-2xl`}>
                                {club.logo}
                              </div>
                              <span className="font-bold text-white text-base tracking-wide">{club.club}</span>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <span className="font-medium text-gray-400 text-sm tracking-wide">{club.city}</span>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <div className="flex items-center gap-2">
                              <span className="font-black text-orange-400 text-xl tracking-wide">{formatPoints(club.points)}</span>
                              <span className="font-medium text-gray-500 text-xs tracking-wide">pts</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'individual' && (
            <Card className="bg-black border border-orange-400 rounded-3xl overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-orange-400 text-black">
                      <tr>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Rank</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Athlete</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Club</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">City</th>
                        <th className="px-4 md:px-6 py-5 text-left font-black text-sm tracking-widest whitespace-nowrap">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredIndividualLeaderboard.map((athlete, index) => (
                        <tr key={index} className="border-b border-gray-800 hover:bg-gray-900 transition-all">
                          <td className="px-4 md:px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className={`${getRankBadgeColor(athlete.rank)} w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm`}>
                                {getRankIcon(athlete.rank)}
                              </div>
                              {athlete.rank <= 3 && (
                                <Medal className="w-4 h-4 text-orange-400" />
                              )}
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-2xl bg-orange-400/10 flex items-center justify-center text-2xl border border-orange-400/20">
                                {athlete.photo}
                              </div>
                              <div>
                                <div className="font-bold text-white text-base tracking-wide">{athlete.name}</div>
                                <div className="font-medium text-gray-400 text-xs tracking-wide">{athlete.gender}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <span className="font-medium text-gray-400 text-sm tracking-wide">{athlete.club}</span>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <span className="font-medium text-gray-400 text-sm tracking-wide">{athlete.city}</span>
                          </td>
                          <td className="px-4 md:px-6 py-5">
                            <div className="flex items-center gap-2">
                              <span className="font-black text-orange-400 text-lg tracking-wide">{athlete.time}</span>
                              <span className="font-medium text-gray-500 text-xs tracking-wide">min</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'territory' && (
            <div className="flex flex-col gap-5">
              {/* Territory Cards */}
              <div className="lg:col-span-3 space-y-4">
                <h3 className="font-black text-white text-2xl tracking-tight mb-6">
                  Current Territory Ownership
                </h3>
                {territories.map((territory, index) => (
                  <Card key={index} className="bg-black border-2 border-orange-400 rounded-3xl hover:border-orange-400 transition-all group">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                          <div className={`${territory.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-2xl group-hover:scale-110 transition-transform`}>
                            {territory.city.substring(0, 1)}
                          </div>
                          <div>
                            <h4 className="font-black text-white text-xl tracking-tight mb-1">{territory.city}</h4>
                            <p className="font-medium text-gray-400 text-sm tracking-wide">Controlled by {territory.club}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black border-2 border-orange-400">
                            <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                            <span className="font-black text-orange-400 text-xs tracking-widest uppercase">Since {territory.since}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Legend */}
                <Card className="bg-black border border-orange-400 rounded-3xl mt-8">
                  <CardContent className="p-6">
                    <h4 className="font-black text-white text-base tracking-tight mb-4">Territory Legend</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {territories.map((territory, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-black rounded-2xl border-2 border-orange-400 hover:border-orange-400 transition-all">
                          <div className={`${territory.color} w-3 h-3 rounded-full`}></div>
                          <span className="font-bold text-white text-sm tracking-wide">{territory.club}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-black border border-orange-400 sticky top-24">
                <CardContent className="p-2">
                  <div className="min-h-[500px] flex items-center justify-center bg-black rounded-2xl">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243.597!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c91a25bb%3A0x5f72f30a7a9f5f3!2sBangalore%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sin!4v1618428505462!5m2!1sen!2sin"
                      width="100%"
                      height="500"
                      style={{ border: 0 }}
                      className='rounded-lg'
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Clublympics Territory Map - Bangalore"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Real-time Notice */}
      <section className="w-full py-8 bg-black border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>
              <span className="font-bold text-white text-base md:text-lg tracking-wide">Live Updates</span>
            </div>
            <span className="font-medium text-gray-400 text-sm md:text-base tracking-wide">
              Leaderboards update in real-time during events
            </span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Leaderboards;