import { motion } from "motion/react";
import {
  Twitter,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Heart,
  Zap,
  Shield,
  Globe,
} from "lucide-react";

const footerLinks = {
  products: [
    { name: "Minecraft Hosting", href: "#" },
    { name: "VPS Hosting", href: "#" },
    { name: "Bot Hosting", href: "#" },
    { name: "Dedicated Servers", href: "#" },
    { name: "Domain Registration", href: "#" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Live Chat", href: "#" },
    { name: "Server Status", href: "#" },
    { name: "Contact Support", href: "#" },
    { name: "Documentation", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Press Kit", href: "#" },
    { name: "Partners", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
    { name: "SLA Agreement", href: "#" },
    { name: "Acceptable Use", href: "#" },
  ],
};

const socialLinks = [
  {
    icon: Twitter,
    href: "#",
    label: "Twitter",
    gradient: "from-neon-blue to-neon-purple",
  },
  {
    icon: Github,
    href: "#",
    label: "GitHub",
    gradient: "from-neon-purple to-neon-pink",
  },
  {
    icon: Linkedin,
    href: "#",
    label: "LinkedIn",
    gradient: "from-neon-pink to-neon-lime",
  },
  {
    icon: Mail,
    href: "#",
    label: "Email",
    gradient: "from-neon-lime to-neon-blue",
  },
];

const features = [
  { icon: Zap, text: "Instant Setup" },
  { icon: Shield, text: "DDoS Protection" },
  { icon: Globe, text: "Global Network" },
  { icon: Heart, text: "24/7 Support" },
];

export function Footer() {
  return (
    <footer className="relative bg-bg-secondary border-t border-neon-blue/20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/50 to-transparent"></div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-4"
            >
              <div className="mb-6">
                <h3 className="text-3xl font-bold neon-gradient-text mb-4">
                  RadheCraft
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Powering the future of gaming with{" "}
                  <span className="text-neon-blue">
                    AI-driven infrastructure
                  </span>{" "}
                  and
                  <span className="text-neon-purple">
                    {" "}
                    next-generation hosting solutions
                  </span>
                  . Join thousands of gamers who trust us for
                  their{" "}
                  <span className="text-neon-lime">
                    digital adventures
                  </span>
                  .
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-gray-400">
                  <Mail className="w-4 h-4 text-neon-blue mr-3" />
                  <span className="text-sm">
                    support@radhecraft.com
                  </span>
                </div>
                
                <div className="flex items-center text-gray-400">
                  <MapPin className="w-4 h-4 text-neon-pink mr-3" />
                  <span className="text-sm">
                    Pune,Mumbai,India 403509
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 bg-gradient-to-r ${social.gradient} rounded-lg flex items-center justify-center hover-glow transition-all duration-300 group`}
                      aria-label={social.label}
                    >
                      <IconComponent className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Links Grid */}
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Products */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <h4 className="text-white font-semibold mb-4">
                  Products
                </h4>
                <ul className="space-y-3">
                  {footerLinks.products.map((link, index) => (
                    <motion.li
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-neon-blue transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Support */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h4 className="text-white font-semibold mb-4">
                  Support
                </h4>
                <ul className="space-y-3">
                  {footerLinks.support.map((link, index) => (
                    <motion.li
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-neon-purple transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Company */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h4 className="text-white font-semibold mb-4">
                  Company
                </h4>
                <ul className="space-y-3">
                  {footerLinks.company.map((link, index) => (
                    <motion.li
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-neon-pink transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Legal */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h4 className="text-white font-semibold mb-4">
                  Legal
                </h4>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link, index) => (
                    <motion.li
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-neon-lime transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t border-neon-blue/20 py-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center space-x-3 glass p-4 rounded-lg border border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300"
                >
                  <IconComponent className="w-5 h-5 text-neon-blue" />
                  <span className="text-gray-300 text-sm font-medium">
                    {feature.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-neon-blue/20 py-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center text-gray-400 text-sm">
              <span>
                © 2025 RadheCraft. All rights reserved.
              </span>
              <span className="mx-3 text-neon-blue">•</span>
              <span>Made with</span>
              <Heart className="w-4 h-4 text-neon-pink mx-1 animate-pulse" />
              <span>By RudraCore</span>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-neon-lime rounded-full mr-2 animate-pulse"></span>
                All systems operational
              </span>
              <span className="text-neon-blue">
                Status Page
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-10 w-6 h-6 bg-neon-blue rounded-lg opacity-30"
      ></motion.div>

      <motion.div
        animate={{
          y: [0, 10, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-10 right-1/4 w-4 h-4 bg-neon-purple rounded-lg opacity-20"
      ></motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue to-transparent"></div>
    </footer>
  );
}