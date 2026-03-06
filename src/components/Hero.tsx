import { motion } from 'framer-motion';
import { ArrowRight, Globe, ScanLine } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 flex items-center overflow-hidden bg-[#F5F2ED]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#1A2F23 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1A2F23]/20 bg-[#1A2F23]/5 text-[#1A2F23] text-xs font-medium tracking-wider uppercase">
            <Globe className="w-3 h-3" />
            <span>Universal Translation</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-medium leading-[1.1] text-[#1A2F23]">
            Read the world <br/>
            <span className="italic text-[#8B5E3C]">in your language.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#1A2F23]/70 max-w-md leading-relaxed">
            Point to translate a word. Swipe to translate a sentence. 
            The most natural way to bridge language barriers while reading.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-4 bg-[#1A2F23] text-[#F5F2ED] rounded-full font-medium text-lg hover:bg-[#2C4A3B] transition-all flex items-center justify-center gap-2 group shadow-lg shadow-[#1A2F23]/20">
              Order Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-[#1A2F23]/20 text-[#1A2F23] rounded-full font-medium text-lg hover:bg-[#1A2F23]/5 transition-colors flex items-center justify-center gap-2">
              <ScanLine className="w-5 h-5" />
              See How It Works
            </button>
          </div>

          <div className="pt-8 flex items-center gap-8 border-t border-[#1A2F23]/10">
            <div>
              <div className="font-serif text-3xl text-[#1A2F23]">40+</div>
              <div className="text-sm text-[#1A2F23]/60 uppercase tracking-wide">Languages</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-[#1A2F23]">0.2s</div>
              <div className="text-sm text-[#1A2F23]/60 uppercase tracking-wide">Latency</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-[#1A2F23]">18h</div>
              <div className="text-sm text-[#1A2F23]/60 uppercase tracking-wide">Battery Life</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[600px] flex items-center justify-center"
        >
          {/* Abstract representation of the glasses */}
          <div className="relative w-full max-w-md aspect-[4/3]">
            <div className="absolute inset-0 bg-[#1A2F23]/5 rounded-[40px] rotate-3 transform origin-bottom-right"></div>
            <div className="absolute inset-0 bg-[#1A2F23]/10 rounded-[40px] -rotate-2 transform origin-top-left backdrop-blur-sm"></div>
            
            {/* Main Product Image Placeholder - using a stylized div for now */}
            <div className="relative h-full w-full bg-gradient-to-br from-[#2C4A3B] to-[#1A2F23] rounded-[32px] shadow-2xl overflow-hidden flex items-center justify-center p-8">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
              
              {/* Overlay UI Simulation */}
              <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl max-w-xs w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-white/80 text-xs font-mono uppercase tracking-widest">Live Translation</span>
                </div>
                <div className="space-y-3">
                  <div className="text-white/60 font-serif italic text-lg">"Le monde est un livre..."</div>
                  <div className="h-px w-full bg-white/20"></div>
                  <div className="text-white font-medium text-xl">"The world is a book..."</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
