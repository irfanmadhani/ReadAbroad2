import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#15231b] text-[#F5F2ED]/60 py-16 border-t border-[#F5F2ED]/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="font-serif text-2xl text-[#F5F2ED]">READABROAD</h3>
          <p className="text-sm leading-relaxed max-w-xs">
            Bridging cultures through language, one word at a time. 
            Designed for the curious mind.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-[#F5F2ED] mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Technology</a></li>
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Specifications</a></li>
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Pricing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-[#F5F2ED] mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Warranty</a></li>
            <li><a href="#" className="hover:text-[#F5F2ED] transition-colors">Returns</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-[#F5F2ED] mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#F5F2ED] transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-[#F5F2ED] transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-[#F5F2ED] transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
          <div className="mt-6">
            <p className="text-xs">Subscribe to our newsletter</p>
            <div className="flex mt-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-[#F5F2ED]/5 border border-[#F5F2ED]/10 rounded-l-md px-3 py-2 text-sm w-full focus:outline-none focus:border-[#F5F2ED]/30"
              />
              <button className="bg-[#8B5E3C] text-[#F5F2ED] px-4 py-2 rounded-r-md text-sm font-medium hover:bg-[#7A5235] transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-[#F5F2ED]/5 text-xs text-center md:text-left flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2026 ReadAbroad Technologies Inc. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#F5F2ED]">Privacy Policy</a>
          <a href="#" className="hover:text-[#F5F2ED]">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
