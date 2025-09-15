import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  userId?: string; // If undefined, it's a global notification
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  // Admin functions
  sendNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  getAllNotifications: () => Notification[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

interface NotificationProviderProps {
  children: ReactNode;
}

// Mock notifications
const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Payment Confirmed',
    message: 'Your payment has been confirmed. Your server will be ready within a few minutes.',
    type: 'success',
    timestamp: '2024-03-15T10:30:00Z',
    read: false,
    userId: '1'
  },
  {
    id: '2',
    title: 'Server Maintenance',
    message: 'Scheduled maintenance on US-East servers from 2AM-4AM EST.',
    type: 'info',
    timestamp: '2024-03-14T18:00:00Z',
    read: false
  },
  {
    id: '3',
    title: 'Special Offer',
    message: '50% off VPS plans this weekend! Use code WEEKEND50',
    type: 'info',
    timestamp: '2024-03-13T12:00:00Z',
    read: true
  }
];

export function NotificationProvider({ children }: NotificationProviderProps) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  // Get user-specific notifications
  const getUserNotifications = (): Notification[] => {
    if (!user) return [];
    return notifications.filter(n => !n.userId || n.userId === user.id);
  };

  const unreadCount = getUserNotifications().filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    if (!user) return;
    setNotifications(prev => 
      prev.map(n => 
        (!n.userId || n.userId === user.id) ? { ...n, read: true } : n
      )
    );
  };

  const addNotification = (notificationData: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notificationData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  const sendNotification = (notificationData: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notificationData,
      id: `admin_${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  const getAllNotifications = (): Notification[] => {
    return notifications.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  };

  // Simulate receiving notifications
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        const randomNotifications = [
          {
            title: 'Server Update Available',
            message: 'A new server update is available for your Minecraft server.',
            type: 'info' as const
          },
          {
            title: 'Backup Completed',
            message: 'Your daily backup has been completed successfully.',
            type: 'success' as const
          },
          {
            title: 'Resource Alert',
            message: 'Your server is using 85% of allocated RAM.',
            type: 'warning' as const
          }
        ];

        const randomNotification = randomNotifications[Math.floor(Math.random() * randomNotifications.length)];
        addNotification({
          ...randomNotification,
          userId: user.id
        });
      }
    }, 60000); // Every minute

    return () => clearInterval(interval);
  }, [user]);

  const value: NotificationContextType = {
    notifications: getUserNotifications(),
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
    sendNotification,
    getAllNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}