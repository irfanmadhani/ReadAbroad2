import { motion } from 'framer-motion';
import { Fingerprint, MoveHorizontal, Type } from 'lucide-react';

const features = [
  {
    icon: Fingerprint,
    title: "Point to Translate",
    description: "Simply point at any word to see an instant translation overlay. Perfect for quick vocabulary checks without breaking your flow.",
    color: "bg-[#8B5E3C]"
  },
  {
    icon: MoveHorizontal,
    title: "Swipe for Sentences",
    description: "Glide your finger under a line of text to translate the entire sentence. Understand context and nuance instantly.",
    color: "bg-[#2C4A3B]"
  },
  {
    icon: Type,
    title: "Smart Typography",
    description: "Translations match the font style, size, and weight of the original text for a seamless reading experience.",
    color: "bg-[#1A2F23]"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#E6E2DA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A2F23] mb-6">Intuitive Interaction</h2>
          <p className="text-lg text-[#1A2F23]/70">
            Designed to feel like a natural extension of your reading habits. 
            No buttons, no screens—just you and the text.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#F5F2ED] p-8 rounded-3xl border border-[#1A2F23]/5 hover:border-[#1A2F23]/20 transition-colors shadow-sm hover:shadow-md group"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 text-[#F5F2ED] shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl text-[#1A2F23] mb-4">{feature.title}</h3>
              <p className="text-[#1A2F23]/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
