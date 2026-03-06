import { motion } from 'framer-motion';
import { Glasses, Menu, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F5F2ED]/90 backdrop-blur-md border-b border-[#1A2F23]/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Glasses className="w-6 h-6 text-[#1A2F23]" />
          <span className="font-serif text-xl font-bold tracking-tight text-[#1A2F23]">READABROAD</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide text-[#1A2F23]/80">
          <a href="#features" className="hover:text-[#1A2F23] transition-colors">FEATURES</a>
          <a href="#app" className="hover:text-[#1A2F23] transition-colors">COMPANION APP</a>
          <a href="#specs" className="hover:text-[#1A2F23] transition-colors">SPECS</a>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <button className="hidden md:flex items-center gap-2 px-5 py-2 bg-[#1A2F23] text-[#F5F2ED] rounded-full text-sm font-medium hover:bg-[#2C4A3B] transition-colors">
            <ShoppingBag className="w-4 h-4" />
            <span>Pre-order</span>
          </button>
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-[#1A2F23]" />
          </button>
        </motion.div>
      </div>
    </nav>
  );
}
