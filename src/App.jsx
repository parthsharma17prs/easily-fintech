import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, CircleDollarSign, CheckCircle2, ChevronRight, Menu } from 'lucide-react';
import './index.css';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 rounded-full px-6 py-3 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-fintech-primary rounded-lg flex items-center justify-center">
        <div className="w-4 h-4 bg-fintech-accent rounded-sm" />
      </div>
      <span className="font-bold text-xl tracking-tight text-fintech-primary">Easily</span>
    </div>
    
    <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-fintech-gray">
      <a href="#features" className="hover:text-fintech-primary transition-colors">Features</a>
      <a href="#solutions" className="hover:text-fintech-primary transition-colors">Solutions</a>
      <a href="#pricing" className="hover:text-fintech-primary transition-colors">Pricing</a>
      <a href="#about" className="hover:text-fintech-primary transition-colors">About Us</a>
    </div>

    <div className="hidden md:flex items-center gap-4">
      <button className="text-sm font-semibold text-fintech-primary hover:text-fintech-gray transition-colors">Log In</button>
      <button className="bg-fintech-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-fintech-surface transition-colors">
        Get Started
      </button>
    </div>

    <button className="md:hidden text-fintech-primary">
      <Menu size={24} />
    </button>
  </nav>
);

const HeroCard = () => (
  <motion.div 
    initial={{ y: 0 }}
    animate={{ y: [-10, 10, -10] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    className="relative w-full max-w-sm mx-auto perspective-1000"
  >
    {/* Decorative background blur */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-fintech-accent/40 rounded-full blur-[80px] -z-10" />
    
    {/* Main Credit Card */}
    <div className="dark-glass rounded-3xl p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-fintech-accent/20 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" />
      
      <div className="flex justify-between items-start mb-12">
        <div>
          <p className="text-fintech-gray text-xs font-medium mb-1">Current Balance</p>
          <h3 className="text-white text-3xl font-bold tracking-tight">$24,500.00</h3>
        </div>
        <div className="w-10 h-6 bg-white/20 rounded-md backdrop-blur-sm" /> {/* Chip mock */}
      </div>

      <div className="flex gap-4 mb-8">
        <div className="bg-fintech-accent text-fintech-primary text-xs font-bold px-3 py-1.5 rounded-full">
          +4.5% Today
        </div>
      </div>

      <div className="flex justify-between items-end text-white/80">
        <div>
          <p className="text-[10px] uppercase tracking-wider mb-1 opacity-70">Card Holder</p>
          <p className="font-medium text-sm">ALEXANDER SMITH</p>
        </div>
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full bg-red-500/80 mix-blend-screen" />
          <div className="w-6 h-6 rounded-full bg-yellow-500/80 mix-blend-screen" />
        </div>
      </div>
    </div>

    {/* Floating Element: Quick Transfer */}
    <motion.div 
      initial={{ x: 0 }}
      animate={{ x: [-5, 5, -5] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute -right-12 -bottom-8 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 w-48"
    >
      <p className="text-xs font-bold text-fintech-gray mb-3 uppercase tracking-wider">Recent Transfer</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
          JD
        </div>
        <div>
          <p className="text-sm font-bold text-fintech-primary">Jane Doe</p>
          <p className="text-xs text-green-500 font-semibold">+$450.00</p>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const FeatureSection = () => (
  <section className="py-24 max-w-7xl mx-auto px-6" id="features">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">Financial freedom, faster.</h2>
      <p className="text-fintech-gray max-w-2xl mx-auto text-lg">Everything you need to manage your business finances in one single platform.</p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        { icon: <Zap size={24} className="text-fintech-primary" />, title: "Lightning Fast", desc: "Send and receive money globally in seconds, not days." },
        { icon: <Shield size={24} className="text-fintech-primary" />, title: "Bank-level Security", desc: "Your data is protected with 256-bit AES encryption." },
        { icon: <CircleDollarSign size={24} className="text-fintech-primary" />, title: "Zero Hidden Fees", desc: "Transparent pricing. What you see is what you pay." }
      ].map((feature, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
          className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 group"
        >
          <div className="w-12 h-12 bg-fintech-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {feature.icon}
          </div>
          <h3 className="text-xl font-bold text-fintech-primary mb-3">{feature.title}</h3>
          <p className="text-fintech-gray">{feature.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const App = () => {
  return (
    <div className="min-h-screen relative overflow-hidden font-sans">
      <Navbar />

      <main className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fintech-surface text-fintech-accent text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fintech-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-fintech-accent"></span>
              </span>
              Easily v2.0 is Live!
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-fintech-primary leading-[1.1] mb-6 tracking-tight">
              Manage money <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fintech-primary to-fintech-gray">
                with easily.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-fintech-gray mb-10 leading-relaxed max-w-lg">
              The modern financial stack for ambitious businesses. Open a global account in minutes and scale seamlessly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="relative flex-1">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full h-14 pl-6 pr-4 rounded-full border border-gray-200 focus:outline-none focus:border-fintech-primary focus:ring-2 focus:ring-fintech-primary/20 transition-all text-sm font-medium shadow-sm"
                />
              </div>
              <button className="h-14 px-8 rounded-full bg-fintech-accent hover:bg-[#aef542] text-fintech-primary font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-fintech-accent/30 group">
                Get Started
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=1" alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                <img src="https://i.pravatar.cc/100?img=2" alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                <img src="https://i.pravatar.cc/100?img=3" alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-fintech-surface text-white text-xs font-bold flex items-center justify-center">
                  10k+
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-fintech-primary">Trusted by 10k+ users</p>
                <div className="flex text-yellow-400 text-sm">
                  ★★★★★
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-fintech-surface/5 to-fintech-accent/20 rounded-[3rem] -z-20 transform rotate-3 scale-105" />
            <HeroCard />
          </motion.div>
        </div>
      </main>

      <FeatureSection />

      <footer className="bg-fintech-primary text-white py-12 text-center mt-20">
        <p className="text-fintech-gray font-medium">© 2026 Easily Fintech. Designed for seamless banking.</p>
      </footer>
    </div>
  );
};

export default App;
