import { useEffect } from 'react';
import { useAuth } from './AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
  onShowAuth: () => void;
  onShowLiveChat: () => void;
  onShowContactSales: () => void;
  onShowQRPayment: () => void;
}

export function AuthGuard({ 
  children, 
  onShowAuth, 
  onShowLiveChat, 
  onShowContactSales, 
  onShowQRPayment 
}: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    // If not authenticated and not loading, show auth modal
    if (!isLoading && !isAuthenticated) {
      onShowAuth();
    }
  }, [isAuthenticated, isLoading, onShowAuth]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-neon-purple rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-neon-pink rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}