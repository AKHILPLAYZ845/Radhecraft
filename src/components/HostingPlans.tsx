import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Check, Star, Cpu, HardDrive, Database, Shield, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "./CartContext";
import { useState } from "react";

// Budget Plans Data
const budgetPlans = [
  {
    name: "Grass Plan",
    price: "₹110",
    cpu: "100%",
    ram: "2 GB",
    storage: "8 GB",
    allocation: "1x",
    backup: "1x",
    database: "1x",
    popular: false
  },
  {
    name: "Wood Plan", 
    price: "₹210",
    cpu: "150%",
    ram: "4 GB",
    storage: "16 GB",
    allocation: "2x",
    backup: "1x",
    database: "1x",
    popular: false
  },
  {
    name: "Stone Plan",
    price: "₹310", 
    cpu: "200%",
    ram: "6 GB",
    storage: "24 GB",
    allocation: "2x",
    backup: "1x",
    database: "2x",
    popular: false
  },
  {
    name: "Iron Plan",
    price: "₹420",
    cpu: "250%",
    ram: "8 GB", 
    storage: "28 GB",
    allocation: "3x",
    backup: "1x",
    database: "2x",
    popular: true
  },
  {
    name: "Gold Plan",
    price: "₹540",
    cpu: "300%",
    ram: "10 GB",
    storage: "32 GB", 
    allocation: "4x",
    backup: "2x",
    database: "3x",
    popular: false
  },
  {
    name: "Redstone Plan",
    price: "₹630",
    cpu: "350%",
    ram: "12 GB",
    storage: "42 GB",
    allocation: "4x", 
    backup: "2x",
    database: "3x",
    popular: false
  },
  {
    name: "Lapis Plan",
    price: "₹750",
    cpu: "400%", 
    ram: "14 GB",
    storage: "48 GB",
    allocation: "4x",
    backup: "2x",
    database: "4x",
    popular: false
  },
  {
    name: "Diamond Plan",
    price: "₹850",
    cpu: "450%",
    ram: "16 GB",
    storage: "52 GB",
    allocation: "4x",
    backup: "3x",
    database: "4x",
    popular: false
  },
  {
    name: "Netherite Plan", 
    price: "₹950",
    cpu: "500%",
    ram: "18 GB",
    storage: "58 GB",
    allocation: "5x",
    backup: "3x",
    database: "5x",
    popular: false
  },
  {
    name: "Ender Plan",
    price: "₹1100",
    cpu: "500%",
    ram: "20 GB",
    storage: "64 GB",
    allocation: "7x",
    backup: "3x", 
    database: "7x",
    popular: false
  },
  {
    name: "Wither Plan",
    price: "₹1900",
    cpu: "600%",
    ram: "32 GB",
    storage: "80 GB",
    allocation: "10x",
    backup: "5x",
    database: "10x",
    popular: false
  },
  {
    name: "Dragon Plan",
    price: "₹3500",
    cpu: "800%",
    ram: "64 GB", 
    storage: "128 GB",
    allocation: "12x",
    backup: "5x",
    database: "12x",
    popular: false
  }
];

// Premium Plans Data
const premiumPlans = [
  {
    name: "Trident Plan",
    price: "₹1900",
    cpu: "800%",
    ram: "20 GB",
    storage: "400 GB",
    allocation: "40x",
    backup: "5x",
    database: "20x",
    popular: false
  },
  {
    name: "Sword Plan", 
    price: "₹3100",
    cpu: "800%",
    ram: "32 GB",
    storage: "800 GB",
    allocation: "50x",
    backup: "5x",
    database: "20x",
    popular: true
  },
  {
    name: "Mace Plan",
    price: "₹6300",
    cpu: "1000%",
    ram: "64 GB",
    storage: "1500 GB",
    allocation: "60x",
    backup: "5x",
    database: "20x",
    popular: false
  }
];

// Bot Hosting Plans Data
const botPlans = [
  {
    name: "Starter Plan",
    price: "₹40",
    cpu: "50%",
    ram: "512 MB",
    storage: "4 GB",
    allocation: "1x",
    backup: "1x",
    database: "1x",
    popular: false
  },
  {
    name: "Essential Plan",
    price: "₹65", 
    cpu: "100%",
    ram: "1 GB",
    storage: "6 GB",
    allocation: "2x",
    backup: "1x",
    database: "2x",
    popular: true
  },
  {
    name: "Developer Plan",
    price: "₹120",
    cpu: "150%",
    ram: "2 GB",
    storage: "8 GB",
    allocation: "2x",
    backup: "1x",
    database: "2x",
    popular: false
  },
  {
    name: "Advanced Plan",
    price: "₹200",
    cpu: "200%",
    ram: "4 GB",
    storage: "16 GB",
    allocation: "3x",
    backup: "2x",
    database: "3x",
    popular: false
  },
  {
    name: "Performance Plan",
    price: "₹340",
    cpu: "250%",
    ram: "6 GB",
    storage: "24 GB",
    allocation: "3x",
    backup: "3x",
    database: "3x",
    popular: false
  },
  {
    name: "Ultimate Plan",
    price: "₹660",
    cpu: "300%",
    ram: "8 GB",
    storage: "32 GB", 
    allocation: "4x",
    backup: "4x",
    database: "4x",
    popular: false
  }
];

// VPS Plans Data
const entryVpsPlans = [
  {
    name: "Entry VPS-1",
    price: "₹750",
    cpu: "2 vCore Intel Xeon",
    ram: "8GB RAM",
    storage: "25GB SSD",
    bandwidth: "1TB Bandwidth",
    features: ["1 IPv4", "Basic DDoS", "Scalable"],
    popular: false
  },
  {
    name: "Entry VPS-2",
    price: "₹1200",
    cpu: "4 vCore Intel Xeon", 
    ram: "16GB RAM",
    storage: "50GB SSD",
    bandwidth: "2TB Bandwidth",
    features: ["1 IPv4", "Basic DDoS", "Scalable"],
    popular: true
  },
  {
    name: "Entry VPS-3",
    price: "₹1450",
    cpu: "8 vCore Intel Xeon",
    ram: "32GB RAM",
    storage: "160GB SSD",
    bandwidth: "3TB Bandwidth",
    features: ["1 IPv4", "Basic DDoS", "Scalable"],
    popular: false
  },
  {
    name: "Entry VPS-4",
    price: "₹1850",
    cpu: "10 vCore Intel Xeon",
    ram: "48GB RAM",
    storage: "180GB SSD",
    bandwidth: "3TB Bandwidth",
    features: ["1 IPv4", "Basic DDoS", "Scalable"],
    popular: false
  },
  {
    name: "Entry VPS-5",
    price: "₹2100",
    cpu: "12 vCore Intel Xeon",
    ram: "64GB RAM",
    storage: "200GB SSD",
    bandwidth: "3TB Bandwidth",
    features: ["1 IPv4", "Basic DDoS", "Scalable"],
    popular: false
  }
];

const hpVpsPlans = [
  {
    name: "HP VPS-1",
    price: "₹1200",
    cpu: "4 vCore AMD EPYC",
    ram: "8GB RAM",
    storage: "25GB NVMe SSD",
    bandwidth: "1TB Bandwidth", 
    features: ["1 IPv4", "Standard DDoS"],
    popular: false
  },
  {
    name: "HP VPS-2",
    price: "₹1600",
    cpu: "4 vCore AMD EPYC",
    ram: "16GB RAM",
    storage: "50GB NVMe SSD",
    bandwidth: "2TB Bandwidth",
    features: ["1 IPv4", "Standard DDoS"],
    popular: true
  },
  {
    name: "HP VPS-3", 
    price: "₹2200",
    cpu: "8 vCore AMD EPYC",
    ram: "32GB RAM",
    storage: "100GB NVMe SSD",
    bandwidth: "3TB Bandwidth",
    features: ["1 IPv4", "Standard DDoS"],
    popular: false
  }
];

const ryzenVpsPlans = [
  {
    name: "Ryzen-1",
    price: "₹1050",
    cpu: "2 vCore AMD Ryzen",
    ram: "8GB RAM",
    storage: "50GB NVMe SSD",
    bandwidth: "1TB Bandwidth",
    features: ["Advanced DDoS"],
    popular: false
  },
  {
    name: "Ryzen-2",
    price: "₹1450",
    cpu: "3 vCore AMD Ryzen",
    ram: "12GB RAM",
    storage: "75GB NVMe SSD", 
    bandwidth: "1TB Bandwidth",
    features: ["Advanced DDoS"],
    popular: true
  },
  {
    name: "Ryzen-3",
    price: "₹1850",
    cpu: "4 vCore AMD Ryzen",
    ram: "16GB RAM",
    storage: "120GB NVMe SSD",
    bandwidth: "2TB Bandwidth",
    features: ["Advanced DDoS"],
    popular: false
  },
  {
    name: "Ryzen-4",
    price: "₹2700",
    cpu: "6 vCore AMD Ryzen",
    ram: "24GB RAM",
    storage: "200GB NVMe SSD",
    bandwidth: "3TB Bandwidth",
    features: ["Advanced DDoS"],
    popular: false
  },
  {
    name: "Ryzen-5",
    price: "₹3500",
    cpu: "8 vCore AMD Ryzen",
    ram: "32GB RAM", 
    storage: "300GB NVMe SSD",
    bandwidth: "4TB Bandwidth",
    features: ["Advanced DDoS"],
    popular: false
  }
];

// Domain Pricing Data
const domainPricing = [
  { tld: ".com", monthly: "₹150", yearly: "₹1200", popular: true },
  { tld: ".in", monthly: "₹100", yearly: "₹800", popular: false },
  { tld: ".net", monthly: "₹140", yearly: "₹1100", popular: false },
  { tld: ".org", monthly: "₹130", yearly: "₹1000", popular: false },
  { tld: ".co", monthly: "₹200", yearly: "₹1800", popular: false },
  { tld: ".xyz", monthly: "₹80", yearly: "₹600", popular: false },
  { tld: ".tech", monthly: "₹250", yearly: "₹2400", popular: false },
  { tld: ".online", monthly: "₹180", yearly: "₹1600", popular: false }
];

function PlanCard({ plan, type = "default" }: { plan: any; type?: string }) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    
    const cartItem = {
      name: plan.name,
      price: plan.price,
      type: type === "hosting" ? "hosting" : type === "vps" ? "vps" : "domain",
      details: type === "hosting" || type === "vps" ? {
        cpu: plan.cpu,
        ram: plan.ram,
        storage: plan.storage,
        allocation: plan.allocation,
        backup: plan.backup,
        database: plan.database,
        bandwidth: plan.bandwidth,
        features: plan.features
      } : undefined
    };

    addToCart(cartItem);
    
    // Reset button state after animation
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`relative glass border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300 hover-neon group ${
        plan.popular ? 'border-neon-purple/50 neon-glow-purple' : ''
      }`}>
      {plan.popular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-neon-purple to-neon-pink text-white animate-pulse-neon">
          <Star className="w-3 h-3 mr-1 text-neon-lime" />
          Most Popular
        </Badge>
      )}
      
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-white text-lg font-semibold">{plan.name}</CardTitle>
        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-2">
          {plan.price}<span className="text-lg text-gray-400">/month</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {type === "hosting" && (
          <>
            <div className="flex items-center text-gray-300">
              <Cpu className="w-4 h-4 text-neon-blue mr-3" />
              CPU: {plan.cpu}
            </div>
            <div className="flex items-center text-gray-300">
              <HardDrive className="w-4 h-4 text-neon-purple mr-3" />
              RAM: {plan.ram}
            </div>
            <div className="flex items-center text-gray-300">
              <Database className="w-4 h-4 text-neon-pink mr-3" />
              Storage: {plan.storage}
            </div>
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-neon-lime mr-3" />
              Allocations: {plan.allocation}
            </div>
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-neon-blue mr-3" />
              Backups: {plan.backup}
            </div>
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-neon-purple mr-3" />
              Databases: {plan.database}
            </div>
          </>
        )}

        {type === "vps" && (
          <>
            <div className="flex items-center text-gray-300">
              <Cpu className="w-4 h-4 text-neon-blue mr-3" />
              {plan.cpu}
            </div>
            <div className="flex items-center text-gray-300">
              <HardDrive className="w-4 h-4 text-neon-purple mr-3" />
              {plan.ram}
            </div>
            <div className="flex items-center text-gray-300">
              <Database className="w-4 h-4 text-neon-pink mr-3" />
              {plan.storage}
            </div>
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-neon-lime mr-3" />
              {plan.bandwidth}
            </div>
            {plan.features?.map((feature: string, index: number) => (
              <div key={index} className="flex items-center text-gray-300">
                <Check className="w-4 h-4 text-neon-blue mr-3" />
                {feature}
              </div>
            ))}
          </>
        )}
      </CardContent>

      <CardFooter>
        <motion.div className="w-full" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`w-full transition-all duration-300 font-medium ${
              plan.popular 
                ? 'bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-purple text-white hover-neon' 
                : 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 text-neon-blue hover:bg-gradient-to-r hover:from-neon-blue/30 hover:to-neon-purple/30'
            }`}
          >
            {isAdding ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                Adding...
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </>
            )}
          </Button>
        </motion.div>
      </CardFooter>
    </Card>
    </motion.div>
  );
}

function DomainCard({ domain }: { domain: any }) {
  const { addToCart } = useCart();
  const [isAddingMonthly, setIsAddingMonthly] = useState(false);
  const [isAddingYearly, setIsAddingYearly] = useState(false);

  const handleAddToCart = (type: 'monthly' | 'yearly') => {
    const setLoading = type === 'monthly' ? setIsAddingMonthly : setIsAddingYearly;
    setLoading(true);
    
    const cartItem = {
      name: `${domain.tld} Domain (${type})`,
      price: type === 'monthly' ? domain.monthly : domain.yearly,
      type: "domain" as const
    };

    addToCart(cartItem);
    
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ duration: 0.3 }}>
      <Card className={`glass border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300 hover-neon ${
        domain.popular ? 'border-neon-purple/50 neon-glow-purple' : ''
      }`}>
      {domain.popular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-neon-blue to-neon-purple text-white animate-pulse-neon">
          Popular
        </Badge>
      )}
      
      <CardHeader className="text-center">
        <CardTitle className="text-white text-2xl">{domain.tld}</CardTitle>
      </CardHeader>

      <CardContent className="text-center space-y-4">
        <div>
          <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">{domain.monthly}</div>
          <div className="text-gray-400">per month</div>
        </div>
        <div className="border-t border-neon-blue/20 pt-4">
          <div className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink">{domain.yearly}</div>
          <div className="text-gray-400">per year</div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
        <motion.div className="w-full" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            onClick={() => handleAddToCart('monthly')}
            disabled={isAddingMonthly}
            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white transition-all duration-300 hover-neon font-medium"
          >
            {isAddingMonthly ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Adding...
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add Monthly
              </>
            )}
          </Button>
        </motion.div>
        <motion.div className="w-full" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            onClick={() => handleAddToCart('yearly')}
            disabled={isAddingYearly}
            variant="outline" 
            className="w-full text-neon-lime border-neon-lime/30 hover:bg-neon-lime/10 hover:border-neon-lime transition-all duration-300"
          >
            {isAddingYearly ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                Adding...
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add Yearly
              </>
            )}
          </Button>
        </motion.div>
      </CardFooter>
    </Card>
    </motion.div>
  );
}

interface HostingPlansProps {
  defaultTab?: string;
  onShowLiveChat?: () => void;
  onShowContactSales?: () => void;
}

export function HostingPlans({ 
  defaultTab = "budget",
  onShowLiveChat,
  onShowContactSales 
}: HostingPlansProps) {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-bg-primary relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="neon-gradient-text">RadheCraft</span> Pricing Plans
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Choose the perfect hosting solution for your needs. From budget-friendly options to 
            <span className="text-neon-blue"> enterprise-grade infrastructure</span>.
          </p>
        </motion.div>

        {/* Pricing Tabs */}
        <Tabs defaultValue={defaultTab} className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TabsList className="grid w-full grid-cols-5 mb-12 glass border border-neon-blue/20">
              <TabsTrigger value="budget" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-neon-blue data-[state=active]:to-neon-purple data-[state=active]:text-white transition-all duration-300">Budget Plans</TabsTrigger>
              <TabsTrigger value="premium" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-neon-purple data-[state=active]:to-neon-pink data-[state=active]:text-white transition-all duration-300">Premium Plans</TabsTrigger>
              <TabsTrigger value="bot" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-neon-pink data-[state=active]:to-neon-lime data-[state=active]:text-white transition-all duration-300">Bot Hosting</TabsTrigger>
              <TabsTrigger value="vps" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-neon-lime data-[state=active]:to-neon-blue data-[state=active]:text-white transition-all duration-300">VPS Plans</TabsTrigger>
              <TabsTrigger value="domains" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-neon-blue data-[state=active]:to-neon-purple data-[state=active]:text-white transition-all duration-300">Domains</TabsTrigger>
            </TabsList>
          </motion.div>

          {/* Budget Plans */}
          <TabsContent value="budget">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Budget Hosting Plans</h2>
              <p className="text-gray-400">Affordable hosting solutions perfect for small communities and growing servers.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {budgetPlans.map((plan, index) => (
                <PlanCard key={index} plan={plan} type="hosting" />
              ))}
            </div>
          </TabsContent>

          {/* Premium Plans */}
          <TabsContent value="premium">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Premium Hosting Plans</h2>
              <p className="text-gray-400">High-performance hosting with massive storage and resources for large networks.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {premiumPlans.map((plan, index) => (
                <PlanCard key={index} plan={plan} type="hosting" />
              ))}
            </div>
          </TabsContent>

          {/* Bot Hosting Plans */}
          <TabsContent value="bot">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Bot Hosting Plans</h2>
              <p className="text-gray-400">Optimized hosting specifically designed for Discord bots and automated applications.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {botPlans.map((plan, index) => (
                <PlanCard key={index} plan={plan} type="hosting" />
              ))}
            </div>
          </TabsContent>

          {/* VPS Plans */}
          <TabsContent value="vps">
            <div className="space-y-12">
              {/* Entry Level VPS */}
              <div>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">Entry Level VPS</h2>
                  <p className="text-gray-400">Intel Xeon powered virtual private servers with basic DDoS protection.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {entryVpsPlans.map((plan, index) => (
                    <PlanCard key={index} plan={plan} type="vps" />
                  ))}
                </div>
              </div>

              {/* High Performance VPS */}
              <div>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">High Performance VPS</h3>
                  <p className="text-gray-400">AMD EPYC powered servers with NVMe SSD storage and standard DDoS protection.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {hpVpsPlans.map((plan, index) => (
                    <PlanCard key={index} plan={plan} type="vps" />
                  ))}
                </div>
              </div>

              {/* Ryzen Powered VPS */}
              <div>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Ryzen Powered VPS</h3>
                  <p className="text-gray-400">Latest AMD Ryzen processors with advanced DDoS protection and premium features.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {ryzenVpsPlans.map((plan, index) => (
                    <PlanCard key={index} plan={plan} type="vps" />
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Domain Pricing */}
          <TabsContent value="domains">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Domain Registration</h2>
              <p className="text-gray-400">Register your perfect domain name with competitive pricing and easy management.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {domainPricing.map((domain, index) => (
                <DomainCard key={index} domain={domain} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Additional Info */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16 glass p-8 rounded-2xl border border-neon-blue/30 hover:border-neon-blue/50 transition-all duration-300"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Need Help <span className="text-neon-lime">Choosing?</span>
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our <span className="text-neon-blue">AI-powered expert team</span> is here to help you find the perfect hosting solution for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={onShowContactSales}
                className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white px-8 py-3 transition-all duration-300 hover-neon font-medium"
              >
                Contact Sales
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={onShowLiveChat}
                variant="outline" 
                className="border-neon-lime/30 text-neon-lime hover:bg-neon-lime/10 hover:border-neon-lime px-8 py-3 transition-all duration-300"
              >
                Live Chat Support
              </Button>
            </motion.div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 mt-8">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-neon-lime rounded-full mr-2 animate-pulse"></span>
              99.9% Uptime SLA
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-neon-blue rounded-full mr-2 animate-pulse"></span>
              24/7 AI Support
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-neon-purple rounded-full mr-2 animate-pulse"></span>
              DDoS Protection
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-neon-pink rounded-full mr-2 animate-pulse"></span>
              Free Setup & Migration
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-neon-lime rounded-full mr-2 animate-pulse"></span>
              7-Day Money Back Guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}