import { Battery, Bluetooth, Cpu, Eye, Layers, Weight } from 'lucide-react';

const specs = [
  {
    icon: Eye,
    label: "Display",
    value: "Micro-OLED",
    detail: "3000 nits brightness"
  },
  {
    icon: Cpu,
    label: "Processor",
    value: "ReadAbroad N1",
    detail: "Neural Engine"
  },
  {
    icon: Weight,
    label: "Weight",
    value: "42g",
    detail: "Titanium Frame"
  },
  {
    icon: Battery,
    label: "Battery",
    value: "18 Hours",
    detail: "Active Use"
  },
  {
    icon: Bluetooth,
    label: "Connectivity",
    value: "Bluetooth 5.3",
    detail: "Low Latency"
  },
  {
    icon: Layers,
    label: "Lenses",
    value: "Prescription",
    detail: "Ready & Anti-Reflective"
  }
];

export default function TechSpecs() {
  return (
    <section id="specs" className="py-24 bg-[#F5F2ED]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-[#1A2F23] mb-4">Technical Specifications</h2>
          <p className="text-[#1A2F23]/60">Engineered for invisibility. Powerful enough for the world.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {specs.map((spec, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-[#E6E2DA] flex items-center justify-center mb-4 group-hover:bg-[#1A2F23] group-hover:text-[#F5F2ED] transition-colors duration-300">
                <spec.icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A2F23] mb-1">{spec.value}</h3>
              <div className="text-xs font-medium uppercase tracking-wider text-[#1A2F23]/40 mb-1">{spec.label}</div>
              <div className="text-sm text-[#1A2F23]/60">{spec.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
