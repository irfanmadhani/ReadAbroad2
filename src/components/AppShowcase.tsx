import { motion } from 'framer-motion';
import { BarChart3, BookOpen, BrainCircuit, History } from 'lucide-react';

export default function AppShowcase() {
  return (
    <section id="app" className="py-24 bg-[#1A2F23] text-[#F5F2ED] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative mx-auto max-w-[320px] aspect-[9/19] bg-[#2C4A3B] rounded-[40px] border-8 border-[#2C4A3B] shadow-2xl overflow-hidden">
              {/* App Screen Simulation */}
              <div className="absolute inset-0 bg-[#F5F2ED] text-[#1A2F23] overflow-y-auto no-scrollbar">
                {/* Header */}
                <div className="p-6 bg-[#E6E2DA]">
                  <h3 className="font-serif text-xl font-bold">Dashboard</h3>
                  <p className="text-xs text-[#1A2F23]/60 uppercase tracking-wider mt-1">Today's Progress</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Stats Card */}
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#1A2F23]/5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-[#1A2F23]/10 rounded-lg text-[#1A2F23]">
                        <History className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-sm">Words Learned</span>
                    </div>
                    <div className="text-3xl font-serif font-bold">124</div>
                    <div className="text-xs text-green-600 mt-1">+12% from yesterday</div>
                  </div>

                  {/* Trouble Words Section */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-serif font-bold">Trouble Words</h4>
                      <span className="text-xs text-[#1A2F23]/60">View All</span>
                    </div>
                    <div className="space-y-2">
                      {['Ephemeral', 'Serendipity', 'Petrichor'].map((word, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#1A2F23]/5">
                          <span className="font-medium">{word}</span>
                          <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="font-serif font-bold mb-3">Recommended for You</h4>
                    <div className="bg-[#1A2F23] text-[#F5F2ED] p-4 rounded-2xl">
                      <div className="flex gap-3">
                        <div className="w-12 h-16 bg-[#F5F2ED]/20 rounded-md shrink-0"></div>
                        <div>
                          <div className="font-medium text-sm">The Alchemist</div>
                          <div className="text-xs text-[#F5F2ED]/60 mt-1">Based on your vocabulary level</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-1 lg:order-2"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-[#F5F2ED]">
              Your Personal <br/>
              <span className="text-[#8B5E3C] italic">Language Tutor.</span>
            </h2>
            
            <p className="text-lg text-[#F5F2ED]/70 leading-relaxed">
              The companion app doesn't just track your usage—it learns from it. 
              By analyzing the words you translate most often, it builds a personalized 
              curriculum to help you master difficult vocabulary.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2C4A3B] flex items-center justify-center shrink-0">
                  <BrainCircuit className="w-6 h-6 text-[#F5F2ED]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">Smart Practice</h3>
                  <p className="text-[#F5F2ED]/60 text-sm leading-relaxed">
                    Review "trouble words" that you've translated multiple times. 
                    Spaced repetition ensures you retain what you learn.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2C4A3B] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-6 h-6 text-[#F5F2ED]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">Detailed Analytics</h3>
                  <p className="text-[#F5F2ED]/60 text-sm leading-relaxed">
                    Track your reading speed, vocabulary growth, and language proficiency 
                    over time with beautiful visualizations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2C4A3B] flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-[#F5F2ED]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">Curated Library</h3>
                  <p className="text-[#F5F2ED]/60 text-sm leading-relaxed">
                    Get book recommendations that match your current reading level, 
                    ensuring you're challenged but not overwhelmed.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
