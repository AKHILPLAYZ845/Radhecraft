import { Button } from "./ui/button";
import { ArrowRight, LogIn, Zap, Shield, Globe, MessageCircleQuestion } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { QuickActions } from "./QuickActions";
import { HostingOverview } from "./HostingOverview";
import { DataCenters } from "./DataCenters";
import { useAuth } from "./AuthContext";

interface HeroProps {
  onNavigate: (page: string) => void;
  onShowAuth?: () => void;
}

export function Hero({ onNavigate, onShowAuth }: HeroProps) {
  const { isAuthenticated } = useAuth();
  return (
    <>
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-bg-primary to-neon-purple/5"></div>
        
        {/* Moving Grid */}
        <div 
          className="absolute inset-0 opacity-20 animate-grid"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        ></div>

        {/* Floating Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-full blur-3xl"
        ></motion.div>
        
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-1/2 right-1/4 w-96 h-96 bg-gradient-to-r from-neon-pink/10 to-neon-lime/10 rounded-full blur-3xl"
        ></motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-6 py-3 glass border border-neon-blue/30 rounded-full text-neon-blue mb-8 animate-pulse-neon"
          >
            <span className="w-3 h-3 bg-neon-lime rounded-full mr-3 animate-pulse"></span>
            <span className="text-sm font-medium">🚀 Next-Gen Hosting Technology</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight"
          >
            Future of{" "}
            <span className="neon-gradient-text">
              Gaming
            </span>
            <br />
            <span className="cyber-gradient-text">
              Hosting
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Experience <span className="text-neon-blue font-semibold">ultra-low latency</span> gaming with our 
            <span className="text-neon-purple font-semibold"> AI-powered infrastructure</span>. 
            Join the revolution of <span className="text-neon-lime font-semibold">next-generation hosting</span>.
          </motion.p>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
          >
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-2xl border border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300 hover-glow"
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-blue mb-2">50K+</div>
              <div className="text-gray-400 text-sm">Active Players</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-2xl border border-neon-purple/20 hover:border-neon-purple/40 transition-all duration-300 hover-glow"
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-purple mb-2">99.9%</div>
              <div className="text-gray-400 text-sm">Uptime</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-2xl border border-neon-pink/20 hover:border-neon-pink/40 transition-all duration-300 hover-glow"
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-pink mb-2">24/7</div>
              <div className="text-gray-400 text-sm">AI Support</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-2xl border border-neon-lime/20 hover:border-neon-lime/40 transition-all duration-300 hover-glow"
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-lime mb-2">3</div>
              <div className="text-gray-400 text-sm">Global Nodes</div>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                onClick={() => onNavigate('pricing')}
                className="bg-gradient-to-r from-neon-blue to-neon-purple text-white px-10 py-4 text-lg rounded-xl hover:from-neon-purple hover:to-neon-pink transition-all duration-300 hover-neon font-medium shadow-lg"
              >
                Launch Your Server
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                variant="ghost" 
                onClick={() => onNavigate('support')}
                className="glass border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10 px-10 py-4 text-lg rounded-xl font-medium transition-all duration-300"
              >
                <MessageCircleQuestion className="mr-2" size={20} />
                Get Support
              </Button>
            </motion.div>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <motion.div 
              whileHover={{ y: -5 }}
              className="flex items-center justify-center space-x-3 glass p-4 rounded-xl border border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300"
            >
              <Zap className="text-neon-lime" size={24} />
              <span className="text-gray-300 font-medium">Instant Setup</span>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="flex items-center justify-center space-x-3 glass p-4 rounded-xl border border-neon-purple/20 hover:border-neon-purple/40 transition-all duration-300"
            >
              <Shield className="text-neon-blue" size={24} />
              <span className="text-gray-300 font-medium">DDoS Protection</span>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="flex items-center justify-center space-x-3 glass p-4 rounded-xl border border-neon-pink/20 hover:border-neon-pink/40 transition-all duration-300"
            >
              <Globe className="text-neon-purple" size={24} />
              <span className="text-gray-300 font-medium">Global Network</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 w-8 h-8 bg-neon-blue rounded-lg opacity-60 animate-pulse-neon"
      ></motion.div>
      
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute top-1/3 right-20 w-6 h-6 bg-neon-purple rounded-lg opacity-50 animate-pulse"
      ></motion.div>
      
      <motion.div
        animate={{
          y: [0, -10, 0],
          x: [0, 10, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-1/3 left-1/4 w-10 h-10 bg-neon-lime rounded-lg opacity-40"
      ></motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent"></div>
    </section>

    {/* Additional Sections */}
    <>
      <QuickActions onNavigate={onNavigate} />
      <HostingOverview onNavigate={onNavigate} />
      <DataCenters />
    </>
  </>
  );
}