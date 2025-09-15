import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useCart } from "../components/CartContext";
import { 
  ArrowLeft, 
  Lock, 
  Shield, 
  CheckCircle2, 
  CreditCard,
  Smartphone,
  Building2,
  Wallet,
  Globe
} from "lucide-react";

interface BillingProps {
  onNavigate: (page: string) => void;
}

export function Billing({ onNavigate }: BillingProps) {
  const { items, getCartTotal, getCartCount } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [saveDetails, setSaveDetails] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRazorpayPayment = () => {
    // Basic form validation
    const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'state', 'zipCode', 'country'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
      return;
    }

    setIsProcessing(true);
    
    // Mock Razorpay integration - Replace with actual Razorpay code
    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your actual Razorpay key
      amount: finalTotal * 100, // Amount in paise
      currency: "INR",
      name: "RadheCraft",
      description: "Web Hosting Services",
      image: "/logo.png", // Your logo URL
      handler: function(response: any) {
        // Payment successful
        console.log("Payment successful:", response);
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        setIsProcessing(false);
        // Here you would typically:
        // 1. Verify payment on your backend
        // 2. Create user account/services
        // 3. Send confirmation email
        // 4. Clear cart and redirect to success page
      },
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.phone
      },
      theme: {
        color: "#00d4ff"
      }
    };

    // For demo purposes, we'll simulate the payment
    setTimeout(() => {
      alert("Payment successful! (This is a demo - integrate with actual Razorpay using the options above)");
      setIsProcessing(false);
      // Navigate to success page or clear cart
    }, 3000);
    
    // Uncomment this line when you have Razorpay integrated:
    // const razorpay = new window.Razorpay(options);
    // razorpay.open();
  };

  const total = getCartTotal();
  const setupFee = 0; // Free setup
  const tax = Math.round(total * 0.18); // 18% GST
  const finalTotal = total + setupFee + tax;

  if (items.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen bg-bg-primary py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">No Items to Checkout</h1>
          <p className="text-gray-400 text-lg mb-8">
            Your cart is empty. Add some hosting services to proceed with billing.
          </p>
          <Button 
            onClick={() => onNavigate('pricing')}
            className="bg-gradient-to-r from-neon-blue to-neon-purple text-white px-8 py-3 hover:from-neon-purple hover:to-neon-pink transition-all duration-300"
          >
            Browse Hosting Plans
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-bg-primary py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <button 
              onClick={() => onNavigate('cart')}
              className="flex items-center text-neon-blue hover:text-neon-purple transition-colors mr-4 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
              Back to Cart
            </button>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="neon-gradient-text">Billing Information</span>
          </h1>
          
          {/* Checkout Flow Indicator */}
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-400 mt-6">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-neon-lime flex items-center justify-center text-black font-semibold">
                ✓
              </div>
              <span className="ml-2 text-neon-lime">Cart</span>
            </div>
            <div className="w-8 h-0.5 bg-neon-blue"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white font-semibold">
                2
              </div>
              <span className="ml-2 text-neon-blue">Billing</span>
            </div>
            <div className="w-8 h-0.5 bg-gray-600"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-gray-400 font-semibold">
                3
              </div>
              <span className="ml-2">Payment</span>
            </div>
            <div className="w-8 h-0.5 bg-gray-600"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-gray-400 font-semibold">
                ✓
              </div>
              <span className="ml-2">Success</span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Section - Billing Form */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="glass border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-white text-xl flex items-center">
                    <Building2 className="w-5 h-5 mr-2 text-neon-blue" />
                    Billing Information
                  </CardTitle>
                  <p className="text-gray-400 text-sm">
                    Please provide your billing details for the hosting services
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <Label htmlFor="fullName" className="text-gray-300 flex items-center mb-2">
                      <span>Full Name</span>
                      <span className="text-red-400 ml-1">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      className="bg-bg-secondary border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                    />
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-gray-300 flex items-center mb-2">
                        <span>Email Address</span>
                        <span className="text-red-400 ml-1">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        className="bg-bg-secondary border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-gray-300 flex items-center mb-2">
                        <span>Phone Number</span>
                        <span className="text-red-400 ml-1">*</span>
                      </Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="bg-bg-secondary border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <Label htmlFor="address" className="text-gray-300 flex items-center mb-2">
                      <span>Address</span>
                      <span className="text-red-400 ml-1">*</span>
                    </Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Street address, building, apartment"
                      className="bg-bg-secondary border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                    />
                  </div>

                  {/* City and State */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-gray-300 flex items-center mb-2">
                        <span>City</span>
                        <span className="text-red-400 ml-1">*</span>
                      </Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="Your city"
                        className="bg-bg-secondary border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state" className="text-gray-300 flex items-center mb-2">
                        <span>State</span>
                        <span className="text-red-400 ml-1">*</span>
                      </Label>
                      <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                        <SelectTrigger className="bg-bg-secondary border-neon-blue/30 text-white focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent className="bg-bg-secondary border-neon-blue/30">
                          <SelectItem value="maharashtra">Maharashtra</SelectItem>
                          <SelectItem value="delhi">Delhi</SelectItem>
                          <SelectItem value="karnataka">Karnataka</SelectItem>
                          <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                          <SelectItem value="gujarat">Gujarat</SelectItem>
                          <SelectItem value="rajasthan">Rajasthan</SelectItem>
                          <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                          <SelectItem value="west-bengal">West Bengal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Zip Code and Country */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="zipCode" className="text-gray-300 flex items-center mb-2">
                        <span>ZIP Code</span>
                        <span className="text-red-400 ml-1">*</span>
                      </Label>
                      <Input
                        id="zipCode"
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        placeholder="400001"
                        className="bg-bg-secondary border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country" className="text-gray-300 flex items-center mb-2">
                        <span>Country</span>
                        <span className="text-red-400 ml-1">*</span>
                      </Label>
                      <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                        <SelectTrigger className="bg-bg-secondary border-neon-blue/30 text-white focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300">
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent className="bg-bg-secondary border-neon-blue/30">
                          <SelectItem value="india">India</SelectItem>
                          <SelectItem value="usa">United States</SelectItem>
                          <SelectItem value="canada">Canada</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="australia">Australia</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Save Details Checkbox */}
                  <div className="flex items-center space-x-2 pt-4">
                    <Checkbox 
                      id="saveDetails" 
                      checked={saveDetails}
                      onCheckedChange={setSaveDetails}
                      className="border-neon-blue/30 data-[state=checked]:bg-neon-blue data-[state=checked]:border-neon-blue"
                    />
                    <Label htmlFor="saveDetails" className="text-gray-300 text-sm">
                      Save these details for future orders
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right Section - Order Summary & Payment */}
          <div className="lg:col-span-1 space-y-6 order-1 lg:order-2">
            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="glass border-neon-purple/30 sticky top-24">
                <CardHeader>
                  <CardTitle className="text-white text-xl">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Items List */}
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium">{item.name}</p>
                          <Badge variant="outline" className="border-neon-purple/30 text-neon-purple text-xs mt-1">
                            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                          </Badge>
                          <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-neon-blue font-semibold text-sm">
                          ₹{(parseFloat(item.price.replace('₹', '').replace(',', '')) * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  <hr className="border-neon-blue/20" />

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-gray-300">
                      <span>Subtotal ({getCartCount()} items)</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Setup Fee</span>
                      <span className="text-neon-lime">Free</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>GST (18%)</span>
                      <span>₹{tax.toLocaleString()}</span>
                    </div>
                    <hr className="border-neon-blue/20" />
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-white">Total</span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple neon-glow-blue">
                        ₹{finalTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Razorpay Payment Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="glass border-neon-pink/30">
                <CardHeader>
                  <CardTitle className="text-white text-xl flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-neon-pink" />
                    Secure Payment
                  </CardTitle>
                  <p className="text-gray-400 text-sm">
                    Pay securely with Razorpay - India's most trusted payment gateway
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Payment Methods Icons */}
                  <div className="grid grid-cols-4 gap-3">
                    <div className="glass p-3 rounded-lg border border-neon-blue/20 flex items-center justify-center hover:border-neon-blue/40 transition-all duration-300">
                      <Smartphone className="w-5 h-5 text-neon-blue" />
                      <span className="text-xs text-gray-300 ml-1">UPI</span>
                    </div>
                    <div className="glass p-3 rounded-lg border border-neon-purple/20 flex items-center justify-center hover:border-neon-purple/40 transition-all duration-300">
                      <CreditCard className="w-5 h-5 text-neon-purple" />
                      <span className="text-xs text-gray-300 ml-1">Card</span>
                    </div>
                    <div className="glass p-3 rounded-lg border border-neon-pink/20 flex items-center justify-center hover:border-neon-pink/40 transition-all duration-300">
                      <Building2 className="w-5 h-5 text-neon-pink" />
                      <span className="text-xs text-gray-300 ml-1">Net</span>
                    </div>
                    <div className="glass p-3 rounded-lg border border-neon-lime/20 flex items-center justify-center hover:border-neon-lime/40 transition-all duration-300">
                      <Wallet className="w-5 h-5 text-neon-lime" />
                      <span className="text-xs text-gray-300 ml-1">Wallet</span>
                    </div>
                  </div>

                  {/* Razorpay Payment Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      onClick={handleRazorpayPayment}
                      disabled={isProcessing}
                      className="w-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue text-white py-4 hover:from-neon-blue hover:via-neon-pink hover:to-neon-purple transition-all duration-500 hover-neon font-medium text-lg group relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      {isProcessing ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                          Processing Payment...
                        </>
                      ) : (
                        <>
                          <Shield className="h-5 w-5 mr-3" />
                          Pay ₹{finalTotal.toLocaleString()} with Razorpay
                        </>
                      )}
                    </Button>
                  </motion.div>

                  {/* Security Badges */}
                  <div className="flex items-center justify-center space-x-4 text-xs text-gray-400 pt-2">
                    <div className="flex items-center">
                      <Shield className="w-3 h-3 mr-1 text-neon-lime" />
                      <span>SSL Protected</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle2 className="w-3 h-3 mr-1 text-neon-blue" />
                      <span>PCI Compliant</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="glass p-4 rounded-lg border border-neon-lime/20"
            >
              <div className="text-center space-y-2">
                <h4 className="text-neon-lime font-semibold text-sm">Why Choose RadheCraft?</h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-neon-lime rounded-full mr-2 animate-pulse"></span>
                    99.9% Uptime
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-neon-blue rounded-full mr-2 animate-pulse"></span>
                    24/7 Support
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-neon-purple rounded-full mr-2 animate-pulse"></span>
                    30-Day Refund
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-neon-pink rounded-full mr-2 animate-pulse"></span>
                    Free Migration
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Fixed Payment Button */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 glass border-t border-neon-blue/20 z-40">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              onClick={handleRazorpayPayment}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue text-white py-4 hover:from-neon-blue hover:via-neon-pink hover:to-neon-purple transition-all duration-500 hover-neon font-medium text-lg group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Processing Payment...
                </>
              ) : (
                <>
                  <Shield className="h-5 w-5 mr-3" />
                  Pay ₹{finalTotal.toLocaleString()}
                </>
              )}
            </Button>
          </motion.div>
        </div>

        {/* Mobile Spacing for Fixed Button */}
        <div className="lg:hidden h-20"></div>
      </div>
    </motion.div>
  );
}