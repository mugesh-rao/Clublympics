import { useEffect, useState } from 'react';
import { useRace } from '../contexts/RaceContext';
import { useAuth } from '../contexts/AuthContext';
import { Users, Play, Square, Trophy, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

interface RaceTrackerProps {
  eventId: string;
  eventName?: string;
}

export const RaceTracker = ({ eventId, eventName }: RaceTrackerProps) => {
  const { currentRace, isInRace, joinRace, leaveRace, participants, elapsedTime } = useRace();
  const { athlete } = useAuth();
  const [showParticipants, setShowParticipants] = useState(false);

  const handleJoinRace = () => {
    if (!athlete?.id) {
      alert('Please log in to join the race');
      return;
    }
    joinRace(eventId, athlete.id);
  };

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusBadge = () => {
    if (!currentRace) {
      return <span className="px-3 py-1 bg-gray-800 text-gray-400 rounded-full text-sm font-bold">Not Joined</span>;
    }

    switch (currentRace.status) {
      case 'waiting':
        return <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-bold animate-pulse">Waiting to Start</span>;
      case 'running':
        return <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-bold animate-pulse">Race Active</span>;
      case 'finished':
        return <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm font-bold">Race Finished</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Race Header */}
      <Card className="bg-black border-orange-400">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-orange-400 animate-pulse"></div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                {eventName || 'Live Race Tracking'}
              </h2>
            </div>
            {getStatusBadge()}
          </div>

          {/* Race Controls */}
          {!isInRace ? (
            <Button
              onClick={handleJoinRace}
              className="w-full bg-orange-400 hover:bg-orange-500 text-black font-bold"
            >
              <Play className="w-4 h-4 mr-2" />
              Join Race
            </Button>
          ) : (
            <div className="space-y-4">
              {/* Race Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-900 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-400 text-sm">Participants</span>
                  </div>
                  <div className="text-2xl font-black text-white">
                    {currentRace?.participantsCount || 0}
                  </div>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-400 text-sm">Elapsed Time</span>
                  </div>
                  <div className="text-2xl font-black text-white">
                    {currentRace?.status === 'running' ? formatTime(elapsedTime) : '--:--'}
                  </div>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-400 text-sm">Finished</span>
                  </div>
                  <div className="text-2xl font-black text-white">
                    {participants.filter(p => p.finished).length}
                  </div>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-400 text-sm">Status</span>
                  </div>
                  <div className="text-sm font-bold text-white uppercase">
                    {currentRace?.status || 'Unknown'}
                  </div>
                </div>
              </div>

              {/* Leave Race Button */}
              <Button
                onClick={leaveRace}
                variant="outline"
                className="w-full border-red-500 text-red-500 hover:bg-red-500/10"
              >
                <Square className="w-4 h-4 mr-2" />
                Leave Race
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Participants List */}
      {isInRace && currentRace && (
        <Card className="bg-black border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black text-white">Live Participants</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowParticipants(!showParticipants)}
                className="text-orange-400 hover:text-orange-300"
              >
                {showParticipants ? 'Hide' : 'Show'} ({participants.length})
              </Button>
            </div>

            {showParticipants && (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {participants.length === 0 ? (
                  <p className="text-gray-400 text-center py-4">No participants yet</p>
                ) : (
                  participants.map((participant, index) => (
                    <div
                      key={participant.userId}
                      className="flex items-center justify-between p-3 bg-gray-900 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-400/20 flex items-center justify-center">
                          <span className="text-orange-400 font-bold text-sm">{index + 1}</span>
                        </div>
                        <div>
                          <div className="text-white font-bold">Participant {participant.userId}</div>
                          {participant.checkpoint && (
                            <div className="text-gray-400 text-sm">
                              <MapPin className="w-3 h-3 inline mr-1" />
                              {participant.checkpoint}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        {participant.finished ? (
                          <div className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-orange-400" />
                            <span className="text-green-400 font-bold text-sm">Finished</span>
                            {participant.finishTime && (
                              <span className="text-gray-400 text-sm ml-2">{participant.finishTime}</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">Racing...</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
