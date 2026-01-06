import { motion } from "framer-motion";
import { Globe, ShoppingCart, Palette, Zap, Search, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";

const features = [
  { icon: Palette, title: "Custom Design", description: "Unique, brand-aligned designs that stand out from the competition." },
  { icon: Zap, title: "Fast Performance", description: "Optimized for speed with sub-second load times." },
  { icon: Search, title: "SEO Optimized", description: "Built with search engines in mind from day one." },
  { icon: ShoppingCart, title: "E-commerce Ready", description: "Full shopping cart, payment processing, and inventory management." },
  { icon: Shield, title: "Secure & Reliable", description: "Enterprise-grade security with 99.9% uptime guarantee." },
  { icon: Globe, title: "Global Reach", description: "Multi-language and multi-currency support for worldwide customers." },
];

export default function WebsitesEcommerce() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="section-padding pt-32 md:pt-40 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-8">
              <Globe className="w-10 h-10 text-primary" />
            </div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mt-4 mb-6">
              Websites & <span className="text-gradient">E-commerce</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Beautiful, high-performance websites and online stores that convert visitors into loyal customers.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 hover-lift"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <Link to="/contact">
              <Button variant="hero" size="xl" className="group">
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
