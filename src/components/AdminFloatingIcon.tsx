import { motion } from "motion/react";
import { Settings, Shield } from "lucide-react";

interface AdminFloatingIconProps {
  onClick: () => void;
}

export function AdminFloatingIcon({ onClick }: AdminFloatingIconProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 1 }}
      className="fixed bottom-6 right-6 z-50 group"
    >
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 bg-gradient-to-br from-neon-purple via-cyber-purple to-neon-blue rounded-full flex items-center justify-center glass border-2 border-neon-blue/30 hover-neon group"
        style={{
          animation: "pulse-neon 3s infinite"
        }}
      >
        {/* Inner Glow */}
        <div className="absolute inset-1 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-full blur-sm"></div>
        
        {/* Icon */}
        <div className="relative z-10 text-white group-hover:text-neon-blue transition-colors duration-300">
          <Shield className="w-6 h-6" />
        </div>

        {/* Rotating Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-[length:200%_200%] animate-spin-slow opacity-60"
             style={{
               mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
               maskComposite: "xor",
               WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
               WebkitMaskComposite: "xor",
               padding: "2px"
             }}>
        </div>
      </motion.button>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-bg-card border border-neon-blue/30 rounded-lg px-3 py-2 glass">
          <p className="text-sm whitespace-nowrap text-neon-blue">Admin Panel</p>
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-neon-blue/30"></div>
        </div>
      </div>
    </motion.div>
  );
}