import { motion } from "framer-motion";
import { Shield, Lock, Eye, CheckCircle } from "lucide-react";

const securityFeatures = [
  {
    icon: Shield,
    title: "256-bit SSL Encryption",
    description: "Bank-level security protecting every transaction"
  },
  {
    icon: Lock,
    title: "Two-Factor Authentication",
    description: "Extra layer of protection for your account"
  },
  {
    icon: Eye,
    title: "Privacy Guaranteed",
    description: "We never sell or share your financial data"
  },
  {
    icon: CheckCircle,
    title: "SOC 2 Certified",
    description: "Meeting the highest security standards"
  }
];

const SecuritySection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your Money is{" "}
              <span className="text-gradient">100% Secure</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We use military-grade encryption and follow industry best practices 
              to ensure your financial data is always protected.
            </p>
            <div className="space-y-4">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=800&fit=crop" 
                alt="Security" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 gradient-primary opacity-20" />
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-6 shadow-xl"
            >
              <div className="text-sm text-muted-foreground mb-2">Protected Users</div>
              <div className="text-3xl font-bold text-gradient">10,000+</div>
              <div className="text-xs text-muted-foreground mt-1">Zero breaches since 2020</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
