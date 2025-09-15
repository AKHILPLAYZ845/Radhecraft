import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, QrCode, CheckCircle, Clock, Smartphone, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import { useNotifications } from './NotificationContext';

interface QRPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
}

interface PendingPayment {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  email: string;
  items: any[];
  total: number;
  timestamp: string;
  status: 'pending' | 'confirmed' | 'rejected';
  paymentMethod: 'QR Code';
}

// Mock pending payments store
const pendingPayments: PendingPayment[] = [];

export function QRPaymentModal({ isOpen, onClose, onPaymentComplete }: QRPaymentModalProps) {
  const [paymentStep, setPaymentStep] = useState<'qr' | 'waiting' | 'success'>('qr');
  const [copied, setCopied] = useState(false);
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { addNotification } = useNotifications();

  // Mock UPI payment details
  const upiId = "radheycraft@paytm";
  const amount = total;
  const upiUrl = `upi://pay?pa=${upiId}&am=${amount}&tn=RadheCraft%20Hosting%20Payment`;

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentDone = () => {
    if (!user) return;

    // Create pending payment record
    const pendingPayment: PendingPayment = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
      email: user.email,
      items: [...items],
      total: total,
      timestamp: new Date().toISOString(),
      status: 'pending',
      paymentMethod: 'QR Code'
    };

    pendingPayments.push(pendingPayment);
    setPaymentStep('waiting');

    // Simulate admin confirmation after 5-15 seconds
    const confirmationTime = Math.random() * 10000 + 5000;
    setTimeout(() => {
      // Update payment status
      const payment = pendingPayments.find(p => p.id === pendingPayment.id);
      if (payment) {
        payment.status = 'confirmed';
        
        // Send confirmation notification
        addNotification({
          title: 'Payment Confirmed',
          message: 'Your payment has been confirmed. Your server request will be delivered within a few minutes.',
          type: 'success',
          userId: user.id
        });

        setPaymentStep('success');
        clearCart();
        
        // Close modal after showing success
        setTimeout(() => {
          onPaymentComplete();
          onClose();
          setPaymentStep('qr');
        }, 3000);
      }
    }, confirmationTime);
  };

  const handleClose = () => {
    if (paymentStep === 'waiting') return; // Don't close while waiting
    setPaymentStep('qr');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-full max-w-md bg-bg-card border border-glass-border rounded-xl p-6 glass"
          onClick={(e) => e.stopPropagation()}
        >
          {paymentStep === 'qr' && (
            <>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <QrCode className="w-6 h-6 text-neon-blue" />
                  <h2 className="text-xl text-white">Scan to Pay</h2>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClose}
                  className="hover:bg-neon-blue/10"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Payment Summary */}
              <div className="bg-bg-tertiary rounded-lg p-4 mb-6">
                <h3 className="text-white mb-2">Payment Summary</h3>
                <div className="space-y-1 text-sm text-gray-400">
                  {items.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span>{item.name} × {item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t border-glass-border pt-2 mt-2">
                    <div className="flex justify-between text-white">
                      <span>Total</span>
                      <span>₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR Code */}
              <div className="text-center mb-6">
                <div className="w-48 h-48 mx-auto bg-white rounded-lg p-4 mb-4">
                  {/* Mock QR Code - In real app, generate actual QR code */}
                  <div className="w-full h-full bg-gray-900 rounded flex items-center justify-center">
                    <div className="grid grid-cols-8 gap-1">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 ${
                            Math.random() > 0.5 ? 'bg-black' : 'bg-white'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-4">
                  Scan this QR code with any UPI app to pay ₹{total.toFixed(2)}
                </p>

                {/* UPI ID */}
                <div className="bg-bg-tertiary rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">UPI ID:</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-white">{upiId}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopyUPI}
                        className="hover:bg-neon-blue/10 p-1"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-neon-blue/10 border border-neon-blue/20 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Smartphone className="w-4 h-4 text-neon-blue" />
                  <span className="text-sm text-neon-blue">How to pay:</span>
                </div>
                <ol className="text-xs text-gray-300 space-y-1 list-decimal list-inside">
                  <li>Open any UPI app (GPay, PhonePe, Paytm, etc.)</li>
                  <li>Scan the QR code or enter the UPI ID</li>
                  <li>Enter amount: ₹{total.toFixed(2)}</li>
                  <li>Complete the payment</li>
                  <li>Click "Done" below after payment</li>
                </ol>
              </div>

              {/* Done Button */}
              <Button
                onClick={handlePaymentDone}
                className="w-full bg-neon-blue hover:bg-neon-blue/80 text-black"
              >
                I have completed the payment
              </Button>
            </>
          )}

          {paymentStep === 'waiting' && (
            <div className="text-center py-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-neon-blue/20 border-t-neon-blue rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl text-white mb-2">Verifying Payment</h3>
              <p className="text-gray-400 mb-4">
                Please wait while we confirm your payment...
              </p>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>This usually takes 30-60 seconds</span>
              </div>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="text-center py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle className="w-8 h-8 text-green-500" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-white mb-2"
              >
                Payment Confirmed!
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-gray-400"
              >
                Your server request will be delivered within a few minutes.
              </motion.p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Export function to get all pending payments for admin
export function getAllPendingPayments(): PendingPayment[] {
  return [...pendingPayments].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

// Export function to confirm payment (for admin)
export function confirmPayment(paymentId: string): boolean {
  const payment = pendingPayments.find(p => p.id === paymentId);
  if (payment && payment.status === 'pending') {
    payment.status = 'confirmed';
    return true;
  }
  return false;
}