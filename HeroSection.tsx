import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
// import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pt-6 md:pt-16 pb-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-hero opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                🎉 New: Smart AI-Powered Insights
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Take Control of Your{" "}
              <span className="text-gradient">Money</span> with WealthWise
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl">
              Track your spending, set goals, invest smarter. Build your financial 
              freedom with intelligent budgeting tools and real-time insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="gradient-primary text-white shadow-glow hover:opacity-90 text-lg px-8"
                onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

            </div>
            
            {/* <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-gradient">10,000+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-3xl font-bold text-gradient">$50M+</div>
                <div className="text-sm text-muted-foreground">Money Managed</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-3xl font-bold text-gradient">4.9★</div>
                <div className="text-sm text-muted-foreground">App Rating</div>
              </div>
            </div> */}
          </motion.div>

          {/* Right Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-float">
              <div className="absolute inset-0 gradient-primary opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop" 
                alt="WealthWise Dashboard" 
                className="w-full h-auto rounded-2xl"
              />
            </div>
            
            {/* Floating Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-xl"
            >
              <div className="text-sm text-muted-foreground mb-1">Monthly Savings</div>
              <div className="text-2xl font-bold text-secondary">+$2,450</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -top-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-xl"
            >
              <div className="text-sm text-muted-foreground mb-1">Investment Growth</div>
              <div className="text-2xl font-bold text-primary">+15.8%</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
