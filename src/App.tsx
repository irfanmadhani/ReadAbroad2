/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AppShowcase from './components/AppShowcase';
import TechSpecs from './components/TechSpecs';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F2ED] selection:bg-[#1A2F23] selection:text-[#F5F2ED]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AppShowcase />
        <TechSpecs />
      </main>
      <Footer />
    </div>
  );
}
