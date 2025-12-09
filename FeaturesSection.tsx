import { motion } from "framer-motion";
import { 
  TrendingUp, 
  PiggyBank, 
  Brain, 
  LineChart, 
  Bell, 
  Shield 
} from "lucide-react";
import { Link } from "react-router-dom";

const featureRoutes: Record<string, string> = {
  "Expense Tracking": "/expense-tracking",
  "Budget Planner": "/budget-planner",
  "Smart Insights": "/smart-insights",
  "Investment Monitoring": "/investment-monitoring",
  "Bill Reminders": "/bill-reminders",
  "Bank-Level Security": "/bank-level-security",
};
const features = [
  {
    icon: TrendingUp,
    title: "Expense Tracking",
    description: "Automatically categorize and track every transaction with AI-powered insights.",
    color: "text-primary"
  },
  {
    icon: PiggyBank,
    title: "Budget Planner",
    description: "Set smart budgets and get alerts when you're approaching your limits.",
    color: "text-secondary"
  },
  {
    icon: Brain,
    title: "Smart Insights",
    description: "Get personalized financial advice based on your spending patterns.",
    color: "text-primary"
  },
  {
    icon: LineChart,
    title: "Investment Monitoring",
    description: "Track stocks, mutual funds, and crypto in one unified dashboard.",
    color: "text-secondary"
  },
  {
    icon: Bell,
    title: "Bill Reminders",
    description: "Never miss a payment with automatic bill tracking and notifications.",
    color: "text-primary"
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "Your data is encrypted with 256-bit SSL protection and 2FA authentication.",
    color: "text-secondary"
  }
];

const FeaturesSection = () => {
  return (
    <section className="pt-12 pb-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="text-gradient">Manage Money</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to give you complete control over your finances
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className={`h-14 w-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`h-7 w-7 ${feature.color}`} />
              </div>
              {featureRoutes[feature.title] ? (
                <Link to={featureRoutes[feature.title]} className="text-xl font-semibold mb-2 inline-block hover:text-primary">
                  {feature.title}
                </Link>
              ) : (
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              )}
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
