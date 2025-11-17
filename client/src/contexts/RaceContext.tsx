import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useSocket } from './SocketContext';

interface ParticipantPosition {
  userId: string;
  position?: number;
  timestamp: Date;
  checkpoint?: string;
  finished?: boolean;
  finishTime?: string;
}

interface RaceData {
  eventId: string;
  status: 'waiting' | 'running' | 'finished';
  startTime: Date | null;
  participants: Map<string, ParticipantPosition>;
  participantsCount: number;
}

interface RaceContextType {
  currentRace: RaceData | null;
  isInRace: boolean;
  joinRace: (eventId: string, userId: string) => void;
  leaveRace: () => void;
  updatePosition: (position: number, checkpoint?: string) => void;
  finishRace: (finishTime: string, position?: number) => void;
  getRaceStatus: () => void;
  participants: ParticipantPosition[];
  elapsedTime: number;
}

const RaceContext = createContext<RaceContextType | undefined>(undefined);

export const RaceProvider = ({ children }: { children: ReactNode }) => {
  const { socket, isConnected } = useSocket();
  const [currentRace, setCurrentRace] = useState<RaceData | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Join race
  const joinRace = useCallback((eventId: string, userId: string) => {
    if (!socket || !isConnected) {
      console.error('Socket not connected');
      return;
    }

    socket.emit('join-race', { eventId, userId });
  }, [socket, isConnected]);

  // Leave race
  const leaveRace = useCallback(() => {
    if (!socket || !isConnected || !currentRace) {
      return;
    }

    socket.emit('leave-race', { eventId: currentRace.eventId });
    setCurrentRace(null);
    setElapsedTime(0);
  }, [socket, isConnected, currentRace]);

  // Update position
  const updatePosition = useCallback((position: number, checkpoint?: string) => {
    if (!socket || !isConnected || !currentRace) {
      return;
    }

    socket.emit('update-position', {
      eventId: currentRace.eventId,
      position,
      timestamp: new Date(),
      checkpoint,
    });
  }, [socket, isConnected, currentRace]);

  // Finish race
  const finishRace = useCallback((finishTime: string, position?: number) => {
    if (!socket || !isConnected || !currentRace) {
      return;
    }

    socket.emit('finish-race', {
      eventId: currentRace.eventId,
      finishTime,
      position,
    });
  }, [socket, isConnected, currentRace]);

  // Get race status
  const getRaceStatus = useCallback(() => {
    if (!socket || !isConnected || !currentRace) {
      return;
    }

    socket.emit('get-race-status', { eventId: currentRace.eventId });
  }, [socket, isConnected, currentRace]);

  // Socket event listeners
  useEffect(() => {
    if (!socket || !isConnected) return;

    // Race joined
    socket.on('race-joined', (data: any) => {
      console.log('Race joined:', data);
      setCurrentRace({
        eventId: data.eventId,
        status: data.status,
        startTime: data.startTime ? new Date(data.startTime) : null,
        participants: new Map(),
        participantsCount: data.participantsCount || 0,
      });
    });

    // Race started
    socket.on('race-started', (data: any) => {
      console.log('Race started:', data);
      setCurrentRace(prev => prev ? {
        ...prev,
        status: 'running',
        startTime: new Date(data.startTime),
      } : null);
    });

    // Position updated
    socket.on('position-updated', (data: any) => {
      console.log('Position updated:', data);
      setCurrentRace(prev => {
        if (!prev) return null;
        const newParticipants = new Map(prev.participants);
        newParticipants.set(data.userId, {
          userId: data.userId,
          position: data.position,
          timestamp: new Date(data.timestamp),
          checkpoint: data.checkpoint,
        });
        return { ...prev, participants: newParticipants };
      });
    });

    // Participant joined
    socket.on('participant-joined', (data: any) => {
      console.log('Participant joined:', data);
      setCurrentRace(prev => prev ? {
        ...prev,
        participantsCount: data.participantsCount,
      } : null);
    });

    // Participant left
    socket.on('participant-left', (data: any) => {
      console.log('Participant left:', data);
      setCurrentRace(prev => {
        if (!prev) return null;
        const newParticipants = new Map(prev.participants);
        newParticipants.delete(data.userId);
        return {
          ...prev,
          participants: newParticipants,
          participantsCount: data.participantsCount,
        };
      });
    });

    // Participant finished
    socket.on('participant-finished', (data: any) => {
      console.log('Participant finished:', data);
      setCurrentRace(prev => {
        if (!prev) return null;
        const newParticipants = new Map(prev.participants);
        newParticipants.set(data.userId, {
          userId: data.userId,
          finished: true,
          finishTime: data.finishTime,
          position: data.position,
          timestamp: new Date(),
        });
        return { ...prev, participants: newParticipants };
      });
    });

    // Race finished
    socket.on('race-finished', (data: any) => {
      console.log('Race finished:', data);
      setCurrentRace(prev => prev ? {
        ...prev,
        status: 'finished',
      } : null);
    });

    // Race left
    socket.on('race-left', (data: any) => {
      console.log('Race left:', data);
      setCurrentRace(null);
      setElapsedTime(0);
    });

    // Race status
    socket.on('race-status', (data: any) => {
      console.log('Race status:', data);
      const participantsMap = new Map();
      data.participants?.forEach((p: any) => {
        participantsMap.set(p.userId, p);
      });
      setCurrentRace({
        eventId: data.eventId,
        status: data.status,
        startTime: data.startTime ? new Date(data.startTime) : null,
        participants: participantsMap,
        participantsCount: data.participantsCount || 0,
      });
    });

    // Participant disconnected
    socket.on('participant-disconnected', (data: any) => {
      console.log('Participant disconnected:', data);
      setCurrentRace(prev => {
        if (!prev) return null;
        const newParticipants = new Map(prev.participants);
        newParticipants.delete(data.userId);
        return {
          ...prev,
          participantsCount: data.participantsCount,
        };
      });
    });

    return () => {
      socket.off('race-joined');
      socket.off('race-started');
      socket.off('position-updated');
      socket.off('participant-joined');
      socket.off('participant-left');
      socket.off('participant-finished');
      socket.off('race-finished');
      socket.off('race-left');
      socket.off('race-status');
      socket.off('participant-disconnected');
    };
  }, [socket, isConnected]);

  // Elapsed time calculator
  useEffect(() => {
    if (!currentRace?.startTime || currentRace.status !== 'running') {
      setElapsedTime(0);
      return;
    }

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - currentRace.startTime!.getTime()) / 1000);
      setElapsedTime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentRace]);

  const participants = currentRace 
    ? Array.from(currentRace.participants.values())
    : [];

  return (
    <RaceContext.Provider
      value={{
        currentRace,
        isInRace: !!currentRace,
        joinRace,
        leaveRace,
        updatePosition,
        finishRace,
        getRaceStatus,
        participants,
        elapsedTime,
      }}
    >
      {children}
    </RaceContext.Provider>
  );
};

export const useRace = () => {
  const context = useContext(RaceContext);
  if (context === undefined) {
    throw new Error('useRace must be used within a RaceProvider');
  }
  return context;
};
