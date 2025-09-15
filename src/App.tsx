import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HostingPlans } from "./components/HostingPlans";
import { Features } from "./components/Features";
import { Community } from "./components/Community";
import { Footer } from "./components/Footer";
import { Support } from "./pages/Support";
import { Products } from "./pages/Products";
import { About } from "./pages/About";
import { Blog } from "./pages/Blog";
import { Cart } from "./pages/Cart";
import { Billing } from "./pages/Billing";
import { Admin } from "./pages/Admin";
import { CartProvider } from "./components/CartContext";
import { AdminFloatingIcon } from "./components/AdminFloatingIcon";
import { AdminLoginModal } from "./components/AdminLoginModal";
import { MetaTags } from "./components/MetaTags";
import { AuthProvider } from "./components/AuthContext";
import { ChatProvider } from "./components/ChatContext";
import { NotificationProvider } from "./components/NotificationContext";
import { AuthModal } from "./components/AuthModal";
import { LiveChatModal } from "./components/LiveChatModal";
import { ContactSalesModal } from "./components/ContactSalesModal";
import { QRPaymentModal } from "./components/QRPaymentModal";
import { AuthGuard } from "./components/AuthGuard";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [showContactSales, setShowContactSales] = useState(false);
  const [showQRPayment, setShowQRPayment] = useState(false);

  // Scroll to top with smooth animation when page changes
  useEffect(() => {
    setIsPageLoading(true);
    
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    };

    // Small delay to ensure the page has rendered
    const timer = setTimeout(() => {
      scrollToTop();
      setIsPageLoading(false);
    }, 200);
    
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Admin handlers
  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    setCurrentPage("admin");
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setCurrentPage("home");
  };

  const handleAdminIconClick = () => {
    if (isAdminLoggedIn) {
      setCurrentPage("admin");
    } else {
      setShowAdminLogin(true);
    }
  };

  // Prevent direct admin access via URL manipulation
  useEffect(() => {
    if (currentPage === "admin" && !isAdminLoggedIn) {
      setCurrentPage("home");
    }
  }, [currentPage, isAdminLoggedIn]);

  const pageVariants = {
    initial: { opacity: 0, y: 30, scale: 0.98 },
    in: { opacity: 1, y: 0, scale: 1 },
    out: { opacity: 0, y: -30, scale: 1.02 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <motion.div 
            key="home"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary"
          >
            <Hero 
              onNavigate={setCurrentPage} 
              onShowAuth={() => setShowAuthModal(true)}
            />
            <Footer />
          </motion.div>
        );
      case "pricing":
        return (
          <motion.div 
            key="pricing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <HostingPlans 
              onShowLiveChat={() => setShowLiveChat(true)}
              onShowContactSales={() => setShowContactSales(true)}
            />
            <Footer />
          </motion.div>
        );
      case "products":
        return (
          <motion.div 
            key="products"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <Products />
            <Footer />
          </motion.div>
        );
      case "vps":
        return (
          <motion.div 
            key="vps"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <HostingPlans 
              defaultTab="vps"
              onShowLiveChat={() => setShowLiveChat(true)}
              onShowContactSales={() => setShowContactSales(true)}
            />
            <Footer />
          </motion.div>
        );
      case "bot-hosting":
        return (
          <motion.div 
            key="bot-hosting"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <HostingPlans 
              defaultTab="bot"
              onShowLiveChat={() => setShowLiveChat(true)}
              onShowContactSales={() => setShowContactSales(true)}
            />
            <Footer />
          </motion.div>
        );
      case "domains":
        return (
          <motion.div 
            key="domains"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <HostingPlans 
              defaultTab="domains"
              onShowLiveChat={() => setShowLiveChat(true)}
              onShowContactSales={() => setShowContactSales(true)}
            />
            <Footer />
          </motion.div>
        );
      case "blog":
        return (
          <motion.div 
            key="blog"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <Blog />
            <Footer />
          </motion.div>
        );
      case "about":
        return (
          <motion.div 
            key="about"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <About />
            <Footer />
          </motion.div>
        );
      case "support":
        return (
          <motion.div 
            key="support"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <Support />
            <Footer />
          </motion.div>
        );
      case "cart":
        return (
          <motion.div 
            key="cart"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <Cart onNavigate={setCurrentPage} />
            <Footer />
          </motion.div>
        );
      case "billing":
        return (
          <motion.div 
            key="billing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary pt-24"
          >
            <Billing onNavigate={setCurrentPage} />
            <Footer />
          </motion.div>
        );
      case "admin":
        // Security check: only render admin page if logged in
        if (!isAdminLoggedIn) {
          return (
            <motion.div 
              key="home"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="min-h-screen bg-bg-primary"
            >
              <Hero 
              onNavigate={setCurrentPage} 
              onShowAuth={() => setShowAuthModal(true)}
            />
              <Footer />
            </motion.div>
          );
        }
        return (
          <motion.div 
            key="admin"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary"
          >
            <Admin onNavigate={setCurrentPage} onLogout={handleAdminLogout} />
          </motion.div>
        );
      default:
        return (
          <motion.div 
            key="home"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-screen bg-bg-primary"
          >
            <Hero 
              onNavigate={setCurrentPage} 
              onShowAuth={() => setShowAuthModal(true)}
            />
            <Footer />
          </motion.div>
        );
    }
  };

  return (
    <AuthProvider>
      <ChatProvider>
        <NotificationProvider>
          <CartProvider>
            <MetaTags 
              title="Radheycraft"
              description="Your adorable hosting"
            />
            <AuthGuard 
              onShowAuth={() => setShowAuthModal(true)}
              onShowLiveChat={() => setShowLiveChat(true)}
              onShowContactSales={() => setShowContactSales(true)}
              onShowQRPayment={() => setShowQRPayment(true)}
            >
              <div className="min-h-screen bg-bg-primary relative overflow-hidden">
                {/* Animated Background Grid */}
                <div className="fixed inset-0 z-0 opacity-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10"></div>
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '50px 50px'
                    }}
                  ></div>
                </div>

                {/* Floating Particles */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                  <div className="absolute top-20 left-10 w-2 h-2 bg-neon-blue rounded-full animate-float"></div>
                  <div className="absolute top-1/3 right-20 w-3 h-3 bg-neon-purple rounded-full animate-float" style={{animationDelay: '1s'}}></div>
                  <div className="absolute top-2/3 left-1/4 w-2 h-2 bg-neon-pink rounded-full animate-float" style={{animationDelay: '2s'}}></div>
                  <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-neon-lime rounded-full animate-float" style={{animationDelay: '0.5s'}}></div>
                </div>

                {/* Only show header on non-admin pages */}
                {currentPage !== "admin" && (
                  <Header 
                    onNavigate={setCurrentPage} 
                    currentPage={currentPage} 
                    onShowAuth={() => setShowAuthModal(true)}
                  />
                )}
                
                <AnimatePresence mode="wait">
                  {renderPage()}
                </AnimatePresence>

                {/* Admin Floating Icon - only show on non-admin pages */}
                {currentPage !== "admin" && (
                  <AdminFloatingIcon onClick={handleAdminIconClick} />
                )}

                {/* Admin Login Modal */}
                <AdminLoginModal
                  isOpen={showAdminLogin}
                  onClose={() => setShowAdminLogin(false)}
                  onLogin={handleAdminLogin}
                />

                {/* Page Loading Overlay */}
                <AnimatePresence>
                  {isPageLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-50 bg-bg-primary/80 backdrop-blur-sm flex items-center justify-center"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-neon-purple rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-neon-pink rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Auth Modal */}
                <AuthModal
                  isOpen={showAuthModal}
                  onClose={() => setShowAuthModal(false)}
                />

                {/* Live Chat Modal */}
                <LiveChatModal
                  isOpen={showLiveChat}
                  onClose={() => setShowLiveChat(false)}
                />

                {/* Contact Sales Modal */}
                <ContactSalesModal
                  isOpen={showContactSales}
                  onClose={() => setShowContactSales(false)}
                />

                {/* QR Payment Modal */}
                <QRPaymentModal
                  isOpen={showQRPayment}
                  onClose={() => setShowQRPayment(false)}
                  onPaymentComplete={() => {
                    setShowQRPayment(false);
                    setCurrentPage('home');
                  }}
                />
              </div>
            </AuthGuard>
          </CartProvider>
        </NotificationProvider>
      </ChatProvider>
    </AuthProvider>
  );
}