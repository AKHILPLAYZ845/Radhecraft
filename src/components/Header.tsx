import { Button } from "./ui/button";
import { Menu, X, ShoppingCart, LogIn, LogOut, User } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { useCart } from "./CartContext";
import { useAuth } from "./AuthContext";
import { NotificationDropdown } from "./NotificationDropdown";

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  onShowAuth?: () => void;
}

export function Header({ onNavigate, currentPage, onShowAuth }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { getCartCount } = useCart();
  const { user, isAuthenticated, signOut } = useAuth();

  const handleNavClick = (page: string) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    
    // Ensure smooth scroll to top for mobile navigation
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }, 50);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "pricing", label: "Pricing" },
    { id: "products", label: "Products" },
    { id: "vps", label: "VPS" },
    { id: "bot-hosting", label: "Bot Hosting" },
    { id: "domains", label: "Domains" },
    { id: "blog", label: "Blog" },
    { id: "about", label: "About" }
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-neon-blue/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <button 
              onClick={() => handleNavClick("home")}
              className="text-2xl font-bold neon-gradient-text hover:scale-105 transition-transform"
            >
              RadheCraft
            </button>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  currentPage === item.id 
                    ? 'text-neon-blue' 
                    : 'text-gray-300 hover:text-neon-blue'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-neon-blue/10 border border-neon-blue/30 rounded-lg"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  currentPage === item.id ? 'scale-x-100' : ''
                }`}></div>
              </motion.button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Notifications */}
            {isAuthenticated && (
              <NotificationDropdown />
            )}

            {/* Cart Button */}
            <motion.button
              onClick={() => handleNavClick("cart")}
              className="relative p-3 text-gray-300 hover:text-neon-blue transition-colors rounded-lg hover:bg-neon-blue/10 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart size={20} />
              {getCartCount() > 0 && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-neon-purple to-neon-pink text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold animate-pulse-neon"
                >
                  {getCartCount()}
                </motion.div>
              )}
            </motion.button>

            {/* Auth/User Actions */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 text-gray-300 hover:text-neon-blue transition-colors rounded-lg hover:bg-neon-blue/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User size={18} />
                  <span className="text-sm">{user?.displayName}</span>
                </motion.button>

                {/* User Dropdown Menu */}
                {showUserMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowUserMenu(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-bg-card border border-glass-border rounded-xl glass z-50 p-2"
                    >
                      <div className="px-3 py-2 border-b border-glass-border mb-2">
                        <p className="text-white text-sm">{user?.displayName}</p>
                        <p className="text-gray-400 text-xs">@{user?.username}</p>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setShowUserMenu(false);
                          signOut();
                        }}
                        className="w-full justify-start text-left hover:bg-neon-blue/10 text-gray-300 hover:text-white"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </Button>
                    </motion.div>
                  </>
                )}
              </div>
            ) : (
              <Button 
                onClick={onShowAuth}
                className="bg-gradient-to-r from-neon-blue to-neon-purple text-white px-6 py-2 rounded-lg hover:from-neon-purple hover:to-neon-pink transition-all duration-300 hover-glow font-medium"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-neon-blue transition-colors rounded-lg hover:bg-neon-blue/10"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: mobileMenuOpen ? "auto" : 0,
            opacity: mobileMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden border-t border-neon-blue/20"
        >
          <div className="py-4 space-y-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg ${
                  currentPage === item.id 
                    ? 'text-neon-blue bg-neon-blue/10 border border-neon-blue/30' 
                    : 'text-gray-300 hover:text-neon-blue hover:bg-neon-blue/5'
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
              </motion.button>
            ))}
            <div className="pt-4 border-t border-neon-blue/20 space-y-3">
              <motion.button
                onClick={() => handleNavClick("cart")}
                className="w-full flex items-center justify-center px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg text-gray-300 hover:text-neon-blue hover:bg-neon-blue/5 border border-neon-blue/20 hover:border-neon-blue/40"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getCartCount()})
              </motion.button>

              {/* Auth/User Actions Mobile */}
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="px-4 py-2 bg-bg-tertiary rounded-lg">
                    <p className="text-white text-sm">{user?.displayName}</p>
                    <p className="text-gray-400 text-xs">@{user?.username}</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <Button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        signOut();
                      }}
                      variant="outline"
                      className="w-full border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </motion.div>
                </div>
              ) : (
                <motion.div whileHover={{ scale: 1.02 }}>
                  <Button 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onShowAuth?.();
                    }}
                    className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white py-3 rounded-lg hover:from-neon-purple hover:to-neon-pink transition-all duration-300 font-medium"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Neon Glow Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue to-transparent"></div>
    </motion.header>
  );
}