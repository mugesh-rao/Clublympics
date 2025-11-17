import { useEffect, useState } from 'react';
import { useLeaderboard, LeaderboardEntry } from '../contexts/LeaderboardContext';
import { Trophy, TrendingUp, TrendingDown, Minus, RefreshCw } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface LiveLeaderboardProps {
  type: 'global' | 'event' | 'club';
  eventId?: string;
  category?: string;
  gender?: string;
  ageGroup?: string;
  period?: string;
  title?: string;
}

export const LiveLeaderboard = ({
  type,
  eventId,
  category,
  gender,
  ageGroup,
  period = 'all',
  title = 'Live Leaderboard'
}: LiveLeaderboardProps) => {
  const { subscribeToLeaderboard, unsubscribeFromLeaderboard, getLeaderboard } = useLeaderboard();
  const [subscriptionKey, setSubscriptionKey] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    // Subscribe to leaderboard
    const key = subscribeToLeaderboard(type, {
      eventId,
      category,
      gender,
      ageGroup,
      period,
    });
    setSubscriptionKey(key);
    setIsLoading(false);

    // Cleanup on unmount
    return () => {
      if (key) {
        unsubscribeFromLeaderboard(key);
      }
    };
  }, [type, eventId, category, gender, ageGroup, period]);

  const leaderboardData = subscriptionKey ? getLeaderboard(subscriptionKey) : null;

  useEffect(() => {
    if (leaderboardData?.lastUpdated) {
      setLastUpdated(leaderboardData.lastUpdated);
    }
  }, [leaderboardData]);

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-orange-400 text-black';
    if (rank === 2) return 'bg-gray-400 text-black';
    if (rank === 3) return 'bg-orange-600 text-white';
    return 'bg-gray-800 text-white';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
  };

  const getPositionChangeIcon = (change?: number) => {
    if (!change || change === 0) return <Minus className="w-4 h-4 text-gray-500" />;
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-400" />;
    return <TrendingDown className="w-4 h-4 text-red-400" />;
  };

  const getPositionChangeText = (change?: number) => {
    if (!change || change === 0) return null;
    return (
      <span className={`text-xs font-bold ${change > 0 ? 'text-green-400' : 'text-red-400'}`}>
        {change > 0 ? '+' : ''}{change}
      </span>
    );
  };

  if (isLoading) {
    return (
      <Card className="bg-black border-gray-800">
        <CardContent className="p-6">
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-orange-400 animate-spin" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-black border-gray-800">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-orange-400 animate-pulse"></div>
            <h3 className="text-2xl font-black text-white">{title}</h3>
          </div>
          {lastUpdated && (
            <div className="text-gray-400 text-sm">
              Updated {new Date(lastUpdated).toLocaleTimeString()}
            </div>
          )}
        </div>

        {/* Leaderboard Table */}
        {!leaderboardData || leaderboardData.data.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No entries yet</p>
            <p className="text-gray-600 text-sm mt-2">
              Leaderboard will update automatically during the event
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboardData.data.map((entry: LeaderboardEntry, index: number) => (
              <div
                key={entry.userId || entry.clubId || index}
                className={`
                  flex items-center gap-4 p-4 rounded-lg transition-all duration-500
                  ${index < 3 ? 'bg-gradient-to-r from-orange-400/10 to-transparent border border-orange-400/20' : 'bg-gray-900 hover:bg-gray-800'}
                `}
              >
                {/* Rank */}
                <div className="flex items-center gap-2 min-w-[80px]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-lg ${getRankBadgeColor(entry.rank)}`}>
                    {getRankIcon(entry.rank) || entry.rank}
                  </div>
                  {getPositionChangeIcon(entry.positionChange)}
                </div>

                {/* Name & Club */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-white font-bold text-lg truncate">{entry.name}</h4>
                    {getPositionChangeText(entry.positionChange)}
                  </div>
                  {entry.club && (
                    <p className="text-gray-400 text-sm truncate">{entry.club}</p>
                  )}
                  {entry.city && (
                    <p className="text-gray-500 text-xs">{entry.city}</p>
                  )}
                </div>

                {/* Stats */}
                <div className="text-right">
                  {entry.time && (
                    <div className="text-white font-black text-xl">{entry.time}</div>
                  )}
                  {entry.points !== undefined && (
                    <div className="text-orange-400 font-black text-xl">
                      {entry.points.toLocaleString()} pts
                    </div>
                  )}
                  {entry.gender && (
                    <div className="text-gray-500 text-xs mt-1">{entry.gender}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
