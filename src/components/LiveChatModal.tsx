import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageCircle, Wifi, User } from 'lucide-react';
import { useChat } from './ChatContext';
import { useAuth } from './AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LiveChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LiveChatModal({ isOpen, onClose }: LiveChatModalProps) {
  const [message, setMessage] = useState('');
  const { userMessages, sendMessage, isConnected } = useChat();
  const { user } = useAuth();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [userMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    sendMessage(message);
    setMessage('');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end justify-end p-4 bg-black/20 pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 20, y: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, x: 20, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-80 h-96 bg-bg-card border border-glass-border rounded-xl glass pointer-events-auto flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-glass-border">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <MessageCircle className="w-5 h-5 text-neon-blue" />
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                  isConnected ? 'bg-green-500' : 'bg-red-500'
                }`} />
              </div>
              <div>
                <h3 className="text-white">Live Support</h3>
                <div className="flex items-center space-x-1 text-xs text-gray-400">
                  <Wifi className="w-3 h-3" />
                  <span>{isConnected ? 'Online' : 'Offline'}</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="hover:bg-neon-blue/10"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {userMessages.length === 0 ? (
              <div className="text-center text-gray-400 mt-8">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Welcome! How can we help you today?</p>
              </div>
            ) : (
              userMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isAdmin ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 ${
                      msg.isAdmin
                        ? 'bg-bg-tertiary text-white'
                        : 'bg-neon-blue text-black'
                    }`}
                  >
                    {msg.isAdmin && (
                      <div className="flex items-center space-x-1 mb-1">
                        <User className="w-3 h-3" />
                        <span className="text-xs text-gray-300">{msg.displayName}</span>
                      </div>
                    )}
                    <p className="text-sm">{msg.message}</p>
                    <span className={`text-xs ${
                      msg.isAdmin ? 'text-gray-400' : 'text-black/70'
                    }`}>
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-glass-border">
            <div className="flex space-x-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-input-background border-glass-border text-sm"
                disabled={!isConnected}
              />
              <Button
                type="submit"
                size="sm"
                disabled={!message.trim() || !isConnected}
                className="bg-neon-blue hover:bg-neon-blue/80 text-black px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            {!isConnected && (
              <p className="text-xs text-red-400 mt-2">
                Connection lost. Trying to reconnect...
              </p>
            )}
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}