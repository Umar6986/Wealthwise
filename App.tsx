import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Index from "./pages/Index";
import About from "./pages/About";
import Features from "./pages/Features";
// import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import ExpenseTracking from "./pages/ExpenseTracking";
import BudgetPlanner from "./pages/BudgetPlanner";
import SmartInsights from "./pages/SmartInsights";
import InvestmentMonitoring from "./pages/InvestmentMonitoring";
import BillReminders from "./pages/BillReminders";
import BankLevelSecurity from "./pages/BankLevelSecurity";
import { ThemeProvider } from "next-themes";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/features" element={<Features />} />
                {/* <Route path="/pricing" element={<Pricing />} /> */}
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/expense-tracking" element={<ExpenseTracking />} />
                <Route path="/budget-planner" element={<BudgetPlanner />} />
                <Route path="/smart-insights" element={<SmartInsights />} />
                <Route path="/investment-monitoring" element={<InvestmentMonitoring />} />
                <Route path="/bill-reminders" element={<BillReminders />} />
                <Route path="/bank-level-security" element={<BankLevelSecurity />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
