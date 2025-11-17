import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useSocket } from './SocketContext';

export interface Notification {
  id: string;
  type: 'race-start' | 'position-change' | 'achievement' | 'result-published' | 'admin-announcement' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: any;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const { socket, isConnected } = useSocket();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Add notification
  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      read: false,
    };

    setNotifications(prev => [newNotification, ...prev].slice(0, 100)); // Keep only last 100

    // Auto-remove info notifications after 5 seconds
    if (notification.type === 'info') {
      setTimeout(() => {
        clearNotification(newNotification.id);
      }, 5000);
    }
  }, []);

  // Mark as read
  const markAsRead = useCallback((id: string) => {
    setNotifications(prev =>
      prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
    );
  }, []);

  // Mark all as read
  const markAllAsRead = useCallback(() => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  }, []);

  // Clear notification
  const clearNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }, []);

  // Clear all notifications
  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Socket event listeners for real-time notifications
  useEffect(() => {
    if (!socket || !isConnected) return;

    // Race started notification
    socket.on('race-started', (data: any) => {
      addNotification({
        type: 'race-start',
        title: 'Race Started!',
        message: `The race has begun at ${new Date(data.startTime).toLocaleTimeString()}`,
        data,
      });
    });

    // Position updated notification (for significant changes)
    socket.on('position-updated', (data: any) => {
      // Only notify for significant position changes (optional)
      if (data.checkpoint) {
        addNotification({
          type: 'position-change',
          title: 'Checkpoint Reached',
          message: `Participant reached ${data.checkpoint}`,
          data,
        });
      }
    });

    // Participant finished notification
    socket.on('participant-finished', (data: any) => {
      addNotification({
        type: 'info',
        title: 'Participant Finished',
        message: `Finish time: ${data.finishTime}`,
        data,
      });
    });

    // Race finished notification
    socket.on('race-finished', (data: any) => {
      addNotification({
        type: 'achievement',
        title: 'Race Completed!',
        message: `Congratulations! You finished at ${data.finishTime}`,
        data,
      });
    });

    // Leaderboard updated notification
    socket.on('leaderboard-updated', (data: any) => {
      addNotification({
        type: 'info',
        title: 'Leaderboard Updated',
        message: 'Live rankings have been updated',
        data,
      });
    });

    // User position updated notification
    socket.on('user-position-updated', (data: any) => {
      const change = data.position?.positionChange;
      if (change && change !== 0) {
        addNotification({
          type: 'position-change',
          title: change > 0 ? 'Position Up!' : 'Position Changed',
          message: `You moved ${Math.abs(change)} position${Math.abs(change) > 1 ? 's' : ''} ${change > 0 ? 'up' : 'down'}`,
          data,
        });
      }
    });

    // Admin announcement (custom event)
    socket.on('admin-announcement', (data: any) => {
      addNotification({
        type: 'admin-announcement',
        title: data.title || 'Announcement',
        message: data.message,
        data,
      });
    });

    // Result published notification (custom event)
    socket.on('result-published', (data: any) => {
      addNotification({
        type: 'result-published',
        title: 'Results Published',
        message: `Official results for ${data.eventName} are now available`,
        data,
      });
    });

    // Error notification
    socket.on('error', (data: any) => {
      addNotification({
        type: 'error',
        title: 'Error',
        message: data.message || 'An error occurred',
        data,
      });
    });

    return () => {
      socket.off('race-started');
      socket.off('position-updated');
      socket.off('participant-finished');
      socket.off('race-finished');
      socket.off('leaderboard-updated');
      socket.off('user-position-updated');
      socket.off('admin-announcement');
      socket.off('result-published');
      socket.off('error');
    };
  }, [socket, isConnected, addNotification]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotification,
        clearAllNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
