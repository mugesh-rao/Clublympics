import { useEffect, useState } from 'react';
import { useRace } from '../contexts/RaceContext';
import { MapPin, Flag, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface Checkpoint {
  id: string;
  name: string;
  distance: number; // in km
  type: 'start' | 'checkpoint' | 'finish';
}

interface RaceTimelineProps {
  eventId: string;
  checkpoints?: Checkpoint[];
}

const defaultCheckpoints: Checkpoint[] = [
  { id: 'start', name: 'Start Line', distance: 0, type: 'start' },
  { id: 'run1', name: '1.5 KM Run', distance: 1.5, type: 'checkpoint' },
  { id: 'station1', name: 'Station 1 - Burpees', distance: 1.5, type: 'checkpoint' },
  { id: 'station2', name: 'Station 2 - Push-ups', distance: 1.5, type: 'checkpoint' },
  { id: 'station3', name: 'Station 3 - Squats', distance: 1.5, type: 'checkpoint' },
  { id: 'run2', name: 'Final 1.5 KM Run', distance: 3, type: 'checkpoint' },
  { id: 'finish', name: 'Finish Line', distance: 3, type: 'finish' },
];

export const RaceTimeline = ({ eventId, checkpoints = defaultCheckpoints }: RaceTimelineProps) => {
  const { currentRace, participants, elapsedTime } = useRace();
  const [checkpointProgress, setCheckpointProgress] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    // Calculate how many participants are at each checkpoint
    const progress = new Map<string, number>();
    
    checkpoints.forEach(cp => {
      const count = participants.filter(p => p.checkpoint === cp.id).length;
      progress.set(cp.id, count);
    });

    setCheckpointProgress(progress);
  }, [participants, checkpoints]);

  const getCheckpointIcon = (type: string, completed: boolean) => {
    if (type === 'start') {
      return <Flag className={`w-5 h-5 ${completed ? 'text-green-400' : 'text-gray-600'}`} />;
    }
    if (type === 'finish') {
      return <Flag className={`w-5 h-5 ${completed ? 'text-orange-400' : 'text-gray-600'}`} />;
    }
    return completed ? (
      <CheckCircle className="w-5 h-5 text-green-400" />
    ) : (
      <div className="w-5 h-5 rounded-full border-2 border-gray-600" />
    );
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isCheckpointActive = (index: number): boolean => {
    if (!currentRace || currentRace.status !== 'running') return false;
    
    // Simple logic: checkpoints become active sequentially over time
    const timePerCheckpoint = 180; // 3 minutes per checkpoint
    const activeIndex = Math.floor(elapsedTime / timePerCheckpoint);
    return index <= activeIndex;
  };

  return (
    <Card className="bg-black border-gray-800">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-white">Race Timeline</h3>
          {currentRace?.status === 'running' && (
            <div className="flex items-center gap-2 text-orange-400">
              <Clock className="w-4 h-4 animate-pulse" />
              <span className="font-bold">{formatTime(elapsedTime)}</span>
            </div>
          )}
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-800" />

          {/* Checkpoints */}
          <div className="space-y-6">
            {checkpoints.map((checkpoint, index) => {
              const isActive = isCheckpointActive(index);
              const participantCount = checkpointProgress.get(checkpoint.id) || 0;
              const allFinished = currentRace?.status === 'finished';

              return (
                <div key={checkpoint.id} className="relative pl-14">
                  {/* Icon */}
                  <div className={`absolute left-4 top-1 w-8 h-8 rounded-full flex items-center justify-center ${
                    isActive || allFinished ? 'bg-orange-400/20 border-2 border-orange-400' : 'bg-gray-900 border-2 border-gray-700'
                  }`}>
                    {getCheckpointIcon(checkpoint.type, isActive || allFinished)}
                  </div>

                  {/* Content */}
                  <div className={`${isActive || allFinished ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-white font-bold">{checkpoint.name}</h4>
                      {checkpoint.distance > 0 && (
                        <span className="text-gray-400 text-sm">{checkpoint.distance} km</span>
                      )}
                    </div>
                    
                    {(isActive || allFinished) && participantCount > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex -space-x-2">
                          {[...Array(Math.min(participantCount, 3))].map((_, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-orange-400/30 border-2 border-black flex items-center justify-center">
                              <span className="text-orange-400 text-xs font-bold">{i + 1}</span>
                            </div>
                          ))}
                        </div>
                        <span className="text-gray-400 text-sm">
                          {participantCount} participant{participantCount > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}

                    {checkpoint.type === 'checkpoint' && !isActive && currentRace?.status === 'running' && (
                      <div className="mt-2 text-gray-600 text-sm italic">
                        Upcoming checkpoint
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Race Status Overlay */}
          {!currentRace && (
            <div className="absolute inset-0 bg-black/80 rounded-lg flex items-center justify-center">
              <div className="text-center p-6">
                <MapPin className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                <p className="text-gray-400">Join the race to see live timeline</p>
              </div>
            </div>
          )}

          {currentRace?.status === 'waiting' && (
            <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <p className="text-yellow-400 text-sm font-bold text-center">
                ⏳ Waiting for race to start...
              </p>
            </div>
          )}

          {currentRace?.status === 'finished' && (
            <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-green-400 text-sm font-bold text-center">
                🏁 Race Completed!
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
