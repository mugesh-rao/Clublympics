import { useNotifications } from '../contexts/NotificationContext';
import { Bell, X, CheckCircle, AlertCircle, Info, Trophy, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export const NotificationBell = () => {
  const { notifications, unreadCount, markAsRead, clearNotification, markAllAsRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (type: string) => {
    switch (type) {
      case 'race-start':
        return <Trophy className="w-5 h-5 text-orange-400" />;
      case 'position-change':
        return <TrendingUp className="w-5 h-5 text-blue-400" />;
      case 'achievement':
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-orange-400" />;
      default:
        return <Info className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-800 transition-colors"
      >
        <Bell className="w-6 h-6 text-white" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-orange-400 text-black text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Notification Panel */}
          <div className="absolute right-0 mt-2 w-96 bg-black border border-gray-800 rounded-lg shadow-2xl z-50 max-h-[500px] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <h3 className="text-white font-black text-lg">Notifications</h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-orange-400 hover:text-orange-300 text-sm font-bold"
                >
                  Mark all read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-400">No notifications yet</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-800">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-gray-900 transition-colors ${
                        !notification.read ? 'bg-orange-400/5' : ''
                      }`}
                      onClick={() => !notification.read && markAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-white font-bold text-sm">
                              {notification.title}
                            </h4>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                clearNotification(notification.id);
                              }}
                              className="text-gray-400 hover:text-white flex-shrink-0"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-gray-400 text-sm mt-1">
                            {notification.message}
                          </p>
                          <p className="text-gray-600 text-xs mt-2">
                            {new Date(notification.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export const NotificationToast = () => {
  const { notifications } = useNotifications();
  const [visible, setVisible] = useState<string[]>([]);

  // Show latest unread notification as toast
  const latestNotification = notifications.find(n => !n.read && !visible.includes(n.id));

  if (latestNotification && !visible.includes(latestNotification.id)) {
    setVisible([...visible, latestNotification.id]);
    setTimeout(() => {
      setVisible(visible.filter(id => id !== latestNotification.id));
    }, 5000);
  }

  if (!latestNotification || !visible.includes(latestNotification.id)) {
    return null;
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'race-start':
        return <Trophy className="w-5 h-5 text-orange-400" />;
      case 'position-change':
        return <TrendingUp className="w-5 h-5 text-blue-400" />;
      case 'achievement':
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      default:
        return <Info className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className="bg-black border border-orange-400 rounded-lg shadow-2xl p-4 max-w-sm">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            {getIcon(latestNotification.type)}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-bold text-sm mb-1">
              {latestNotification.title}
            </h4>
            <p className="text-gray-400 text-sm">
              {latestNotification.message}
            </p>
          </div>
          <button
            onClick={() => setVisible(visible.filter(id => id !== latestNotification.id))}
            className="text-gray-400 hover:text-white flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
