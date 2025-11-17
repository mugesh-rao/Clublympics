import { Users, Trophy, Award, LogOut, Dumbbell, MapPin, Star, Map, User } from 'lucide-react';
import { AthleteLayout } from '../../components/Layout/AthleteLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';

const MyClub = () => {
  const clubInfo = {
    name: 'Fitness Warriors',
    logo: <Dumbbell className="w-12 h-12 text-white" />,
    city: 'Delhi',
    totalMembers: 45,
    totalPoints: 1250,
    rank: 1,
    description: 'Delhi\'s premier fitness club dedicated to excellence in competitive athletics',
  };

  const clubMembers = [
    { name: 'Rahul Sharma', role: 'Member', points: 120, rank: 3, avatar: <User className="w-6 h-6 text-[#144796]" /> },
    { name: 'Vikram Singh', role: 'Captain', points: 150, rank: 1, avatar: <User className="w-6 h-6 text-[#144796]" /> },
    { name: 'Priya Patel', role: 'Member', points: 135, rank: 2, avatar: <User className="w-6 h-6 text-[#144796]" /> },
    { name: 'Amit Kumar', role: 'Member', points: 110, rank: 5, avatar: <User className="w-6 h-6 text-[#144796]" /> },
    { name: 'Sneha Reddy', role: 'Member', points: 115, rank: 4, avatar: <User className="w-6 h-6 text-[#144796]" /> },
  ];

  const achievements = [
    { title: 'Delhi Champions 2025', icon: <Trophy className="w-8 h-8 text-[#144796]" />, date: 'Nov 2025' },
    { title: 'Most Active Club', icon: <Star className="w-8 h-8 text-[#144796]" />, date: 'Oct 2025' },
    { title: 'Territory Winner - Delhi', icon: <Map className="w-8 h-8 text-[#144796]" />, date: 'Sep 2025' },
  ];

  const handleLeaveClub = () => {
    if (window.confirm('Are you sure you want to leave Fitness Warriors?')) {
      alert('You have left the club successfully!');
    }
  };

  return (
    <AthleteLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            My Club
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            View your club details and team members
          </p>
        </div>

        {/* Club Header */}
        <Card className="bg-gradient-to-r from-[#144796] to-[#1a5fb8] text-white rounded-3xl border-0">
          <CardContent className="p-8">
            <div className="flex items-center gap-6 mb-6">
              <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center text-5xl">
                {clubInfo.logo}
              </div>
              <div>
                <h2 className="font-medium text-3xl tracking-[-0.80px] mb-2">
                  {clubInfo.name}
                </h2>
                <p className="font-medium text-lg tracking-[-0.28px] opacity-90 mb-1">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  {clubInfo.city}
                </p>
                <p className="font-medium text-base tracking-[-0.28px] opacity-80">
                  {clubInfo.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-2xl p-4 text-center">
                <Users className="w-8 h-8 mx-auto mb-2" />
                <p className="font-medium text-2xl tracking-[-0.32px] mb-1">
                  {clubInfo.totalMembers}
                </p>
                <p className="font-medium text-sm tracking-[-0.24px] opacity-80">
                  Members
                </p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 text-center">
                <Trophy className="w-8 h-8 mx-auto mb-2" />
                <p className="font-medium text-2xl tracking-[-0.32px] mb-1">
                  {clubInfo.totalPoints}
                </p>
                <p className="font-medium text-sm tracking-[-0.24px] opacity-80">
                  Total Points
                </p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 text-center">
                <Award className="w-8 h-8 mx-auto mb-2" />
                <p className="font-medium text-2xl tracking-[-0.32px] mb-1">
                  #{clubInfo.rank}
                </p>
                <p className="font-medium text-sm tracking-[-0.24px] opacity-80">
                  City Rank
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Club Members */}
        <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-6">
            <h3 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
              Club Members ({clubMembers.length})
            </h3>
            <div className="space-y-3">
              {clubMembers.map((member, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-[#f9f9f9] rounded-2xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#144796]/10 rounded-full flex items-center justify-center text-2xl">
                      {member.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-black text-base tracking-[-0.28px]">
                          {member.name}
                        </p>
                        {member.role === 'Captain' && (
                          <span className="px-2 py-1 bg-[#144796] text-white rounded-full text-xs">
                            Captain
                          </span>
                        )}
                      </div>
                      <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60">
                        {member.points} points • Rank #{member.rank}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-6">
            <h3 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
              Club Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-[#f9f9f9] rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
                >
                  <div className="text-4xl mb-3">{achievement.icon}</div>
                  <p className="font-medium text-black text-base tracking-[-0.28px] mb-1">
                    {achievement.title}
                  </p>
                  <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-50">
                    {achievement.date}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leave Club */}
        <Card className="bg-red-50 border-red-200 rounded-3xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-red-900 text-base tracking-[-0.28px] mb-1">
                  Leave Club
                </h3>
                <p className="font-medium text-red-700 text-sm tracking-[-0.24px]">
                  You can join another club or stay independent
                </p>
              </div>
              <Button
                onClick={handleLeaveClub}
                variant="outline"
                className="rounded-[20px] border-red-300 text-red-600 hover:bg-red-100"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Leave Club
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AthleteLayout>
  );
};

export default MyClub;
