import { useCallback } from 'react';
import { useSocket } from '../contexts/SocketContext';

export const useAdminSocket = () => {
  const { socket, isConnected } = useSocket();

  const publishResult = useCallback((eventId: string, resultData: any) => {
    if (!socket || !isConnected) {
      console.error('Socket not connected');
      return Promise.reject(new Error('Socket not connected'));
    }

    return new Promise((resolve, reject) => {
      socket.emit('admin-publish-result', {
        eventId,
        resultData,
        userId: 'admin', // Should come from auth context
      });

      socket.once('publish-success', (data) => {
        resolve(data);
      });

      socket.once('error', (error) => {
        reject(error);
      });

      // Timeout after 10 seconds
      setTimeout(() => {
        reject(new Error('Publish timeout'));
      }, 10000);
    });
  }, [socket, isConnected]);

  const sendAnnouncement = useCallback((title: string, message: string, eventId?: string) => {
    if (!socket || !isConnected) {
      console.error('Socket not connected');
      return;
    }

    socket.emit('admin-announcement', {
      title,
      message,
      eventId,
    });
  }, [socket, isConnected]);

  const startRace = useCallback((eventId: string) => {
    if (!socket || !isConnected) {
      console.error('Socket not connected');
      return Promise.reject(new Error('Socket not connected'));
    }

    return new Promise((resolve, reject) => {
      socket.emit('admin-start-race', {
        eventId,
      });

      socket.once('admin-action-success', (data) => {
        resolve(data);
      });

      socket.once('error', (error) => {
        reject(error);
      });

      // Timeout after 10 seconds
      setTimeout(() => {
        reject(new Error('Start race timeout'));
      }, 10000);
    });
  }, [socket, isConnected]);

  return {
    publishResult,
    sendAnnouncement,
    startRace,
  };
};
