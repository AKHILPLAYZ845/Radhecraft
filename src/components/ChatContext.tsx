import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  message: string;
  timestamp: string;
  isAdmin: boolean;
}

export interface ChatSession {
  userId: string;
  username: string;
  displayName: string;
  lastMessage?: ChatMessage;
  unreadCount: number;
  messages: ChatMessage[];
}

interface ChatContextType {
  // User chat functionality
  userMessages: ChatMessage[];
  sendMessage: (message: string) => void;
  isConnected: boolean;
  
  // Admin chat functionality
  chatSessions: ChatSession[];
  selectedSession: string | null;
  selectSession: (userId: string) => void;
  sendAdminMessage: (userId: string, message: string) => void;
  markAsRead: (userId: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}

interface ChatProviderProps {
  children: ReactNode;
}

// Mock chat data
const mockMessages: ChatMessage[] = [
  {
    id: '1',
    userId: '1',
    username: 'john25',
    displayName: 'John Doe',
    message: 'Hi, I need help with my server setup',
    timestamp: '2024-03-15T10:30:00Z',
    isAdmin: false
  },
  {
    id: '2',
    userId: '1',
    username: 'admin',
    displayName: 'RadheCraft Support',
    message: 'Hello John! I\'d be happy to help you with your server setup. What specific issue are you facing?',
    timestamp: '2024-03-15T10:32:00Z',
    isAdmin: true
  },
  {
    id: '3',
    userId: '2',
    username: 'sarah_w',
    displayName: 'Sarah Wilson',
    message: 'Is there a discount for annual plans?',
    timestamp: '2024-03-15T11:15:00Z',
    isAdmin: false
  }
];

export function ChatProvider({ children }: ChatProviderProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(true);

  // Simulate websocket connection
  useEffect(() => {
    // Simulate periodic new messages for demo
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        // Randomly add admin responses
        const userSessions = getChatSessions();
        if (userSessions.length > 0) {
          const randomSession = userSessions[Math.floor(Math.random() * userSessions.length)];
          const adminResponse: ChatMessage = {
            id: `admin_${Date.now()}`,
            userId: randomSession.userId,
            username: 'admin',
            displayName: 'RadheCraft Support',
            message: 'Thank you for your patience. Is there anything else I can help you with?',
            timestamp: new Date().toISOString(),
            isAdmin: true
          };
          setMessages(prev => [...prev, adminResponse]);
        }
      }
    }, 30000); // Every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getUserMessages = (): ChatMessage[] => {
    if (!user) return [];
    return messages.filter(msg => msg.userId === user.id);
  };

  const sendMessage = (message: string) => {
    if (!user) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
      message,
      timestamp: new Date().toISOString(),
      isAdmin: false
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Simulate admin response after 2-5 seconds
    setTimeout(() => {
      const adminResponse: ChatMessage = {
        id: `admin_${Date.now()}`,
        userId: user.id,
        username: 'admin',
        displayName: 'RadheCraft Support',
        message: 'Thank you for your message. A support agent will respond shortly!',
        timestamp: new Date().toISOString(),
        isAdmin: true
      };
      setMessages(prev => [...prev, adminResponse]);
    }, Math.random() * 3000 + 2000);
  };

  const getChatSessions = (): ChatSession[] => {
    const sessionMap = new Map<string, ChatSession>();
    
    messages.forEach(msg => {
      if (!msg.isAdmin) {
        const session = sessionMap.get(msg.userId) || {
          userId: msg.userId,
          username: msg.username,
          displayName: msg.displayName,
          messages: [],
          unreadCount: 0
        };
        
        session.messages = messages.filter(m => m.userId === msg.userId);
        session.lastMessage = session.messages[session.messages.length - 1];
        session.unreadCount = session.messages.filter(m => 
          m.isAdmin && new Date(m.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
        ).length;
        
        sessionMap.set(msg.userId, session);
      }
    });
    
    return Array.from(sessionMap.values()).sort((a, b) => 
      new Date(b.lastMessage?.timestamp || 0).getTime() - 
      new Date(a.lastMessage?.timestamp || 0).getTime()
    );
  };

  const selectSession = (userId: string) => {
    setSelectedSession(userId);
  };

  const sendAdminMessage = (userId: string, message: string) => {
    const adminMessage: ChatMessage = {
      id: `admin_${Date.now()}`,
      userId,
      username: 'admin',
      displayName: 'RadheCraft Support',
      message,
      timestamp: new Date().toISOString(),
      isAdmin: true
    };
    
    setMessages(prev => [...prev, adminMessage]);
  };

  const markAsRead = (userId: string) => {
    // In a real app, this would update read status on the server
    console.log(`Marked messages as read for user: ${userId}`);
  };

  const value: ChatContextType = {
    userMessages: getUserMessages(),
    sendMessage,
    isConnected,
    chatSessions: getChatSessions(),
    selectedSession,
    selectSession,
    sendAdminMessage,
    markAsRead
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}