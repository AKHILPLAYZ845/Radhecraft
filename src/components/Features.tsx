import { Card, CardContent, CardHeader } from "./ui/card";
import { 
  Shield, 
  Zap, 
  Globe, 
  HeadphonesIcon, 
  Database, 
  Settings,
  Clock,
  Users,
  Smartphone
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    icon: Shield,
    title: "DDoS Protection",
    description: "Enterprise-grade protection against attacks to keep your server online 24/7."
  },
  {
    icon: Zap,
    title: "Instant Setup", 
    description: "Your server goes live in under 60 seconds. No waiting, just gaming."
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "15 server locations worldwide for the lowest latency possible."
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Expert Minecraft support team available around the clock via live chat."
  },
  {
    icon: Database,
    title: "SSD Storage",
    description: "Lightning-fast NVMe SSD storage for superior performance and quick world loading."
  },
  {
    icon: Settings,
    title: "Full FTP Access",
    description: "Complete control with FTP access, custom JARs, and mod support."
  },
  {
    icon: Clock,
    title: "Auto Backups",
    description: "Automated daily backups stored securely. Restore your world anytime."
  },
  {
    icon: Users,
    title: "Unlimited Slots",
    description: "No player limits. Host as many players as your server can handle."
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Manage your server on-the-go with our intuitive mobile application."
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Powerful features and tools to help you create the perfect Minecraft experience for your community.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:translate-y-[-4px]">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Performance Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Unmatched Performance
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Our infrastructure is built specifically for Minecraft hosting. With the latest hardware, 
              optimized software, and global CDN, your players will experience smooth, lag-free gameplay.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                <span className="text-gray-300">Latest Intel Xeon processors</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                <span className="text-gray-300">DDR4 ECC memory</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                <span className="text-gray-300">NVMe SSD storage</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                <span className="text-gray-300">1Gbps+ network connections</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback 
              src="https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVyc3xlbnwxfHx8fDE3NTc3NjY1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Data center servers"
              className="w-full h-80 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-transparent rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
}