import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Thompson",
    role: "Server Owner",
    content: "RadheCraft has been incredible for our community. Zero downtime and amazing support!",
    rating: 5,
    server: "SkyBlock Paradise"
  },
  {
    name: "Maria Rodriguez",
    role: "Community Manager", 
    content: "The performance is outstanding. Our players love how smooth everything runs now.",
    rating: 5,
    server: "Creative Builders"
  },
  {
    name: "James Wilson",
    role: "Server Admin",
    content: "Best hosting service I've used. The control panel is intuitive and support is top-notch.",
    rating: 5,
    server: "Survival Champions"
  },
  {
    name: "Sarah Chen",
    role: "Network Owner",
    content: "Managing multiple servers is so easy with RadheCraft. Highly recommend!",
    rating: 5,
    server: "Mega Network"
  },
  {
    name: "Michael Brown",
    role: "YouTuber",
    content: "Perfect for content creation servers. Never had any issues during livestreams.",
    rating: 5,
    server: "Creator's Hub"
  },
  {
    name: "Emma Davis",
    role: "Community Leader",
    content: "The auto-backup feature saved our world multiple times. Couldn't be happier!",
    rating: 5,
    server: "Adventure Realm"
  }
];

export function Community() {
  return (
    <section id="community" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Loved by Minecraft Communities
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Join thousands of satisfied server owners who trust RadheCraft for their hosting needs.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">50,000+</div>
            <div className="text-gray-400">Active Players</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">5,000+</div>
            <div className="text-gray-400">Servers Hosted</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">99.9%</div>
            <div className="text-gray-400">Uptime Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">24/7</div>
            <div className="text-gray-400">Support Available</div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gray-800 border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial */}
                <p className="text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* User Info */}
                <div className="flex items-center">
                  <Avatar className="mr-4">
                    <AvatarFallback className="bg-green-600 text-white">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                    <div className="text-green-400 text-sm">{testimonial.server}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 bg-gradient-to-r from-green-600/20 to-emerald-600/20 p-8 rounded-lg border border-green-500/30">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Join Our Community?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Start your Minecraft server today and become part of the RadheCraft family. 
            Experience the difference that quality hosting makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Start Your Server Now
            </button>
            <button className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}