/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Cloud, 
  Database, 
  Cpu, 
  CheckCircle2, 
  Globe2, 
  Users2, 
  Calendar,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Approach', href: '#approach' },
    { name: 'Impact', href: '#impact' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-ibm-blue flex items-center justify-center">
            <Cloud className="text-white w-5 h-5" />
          </div>
          <span className={`font-bold text-xl tracking-tight ${!isScrolled ? 'text-ibm-dark' : 'text-ibm-dark'}`}>
            Cloud Tech <span className="font-light">International</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-ibm-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-ibm-blue text-white px-5 py-2 text-sm font-medium hover:bg-blue-700 transition-all">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-200 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-ibm-blue text-white py-3 font-medium">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden ibm-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-ibm-blue/10 text-ibm-blue px-3 py-1 text-xs font-bold uppercase tracking-widest mb-6">
              Next-Gen Enterprise Solutions
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 text-ibm-dark">
              Accelerating the world's <span className="text-ibm-blue">digital evolution.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Cloud Tech International delivers enterprise-grade Software Development, Cloud, Data, and AI services. We bridge the gap between legacy systems and future-ready innovation.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-ibm-blue text-white px-8 py-4 font-medium flex items-center gap-2 hover:bg-blue-700 transition-all group">
                Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-ibm-dark text-ibm-dark px-8 py-4 font-medium hover:bg-ibm-dark hover:text-white transition-all">
                Our Legacy
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <div className="w-full h-full bg-gradient-to-l from-ibm-blue/5 to-transparent flex items-center justify-center">
          <motion.div 
            animate={{ 
              rotate: [0, 5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="w-96 h-96 border border-ibm-blue/20 rounded-full flex items-center justify-center"
          >
            <div className="w-64 h-64 border border-ibm-blue/40 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 bg-ibm-blue/10 rounded-full flex items-center justify-center">
                <Cloud className="w-12 h-12 text-ibm-blue opacity-50" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Years of Legacy', value: '5+', icon: <Calendar className="w-5 h-5" /> },
    { label: 'Happy Customers', value: '100+', icon: <Users2 className="w-5 h-5" /> },
    { label: 'Global Presence', value: '6', icon: <Globe2 className="w-5 h-5" /> },
    { label: 'Service SLA', value: '99.5%', icon: <ShieldCheck className="w-5 h-5" /> },
  ];

  return (
    <section className="bg-ibm-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-2"
            >
              <div className="text-ibm-blue mb-2">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Software Development',
      desc: 'Custom enterprise applications built with scalability and security at the core.',
      icon: <Code2 className="w-8 h-8" />,
      color: 'bg-blue-500'
    },
    {
      title: 'Cloud & DevOps',
      desc: 'Modernize infrastructure with seamless cloud migration and automated CI/CD pipelines.',
      icon: <Cloud className="w-8 h-8" />,
      color: 'bg-indigo-500'
    },
    {
      title: 'Data Engineering',
      desc: 'Transform raw data into actionable insights with robust data architectures.',
      icon: <Database className="w-8 h-8" />,
      color: 'bg-cyan-500'
    },
    {
      title: 'Artificial Intelligence',
      desc: 'Leverage machine learning and generative AI to automate complex business processes.',
      icon: <Cpu className="w-8 h-8" />,
      color: 'bg-violet-500'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Expertise</h2>
          <div className="w-20 h-1 bg-ibm-blue mb-6"></div>
          <p className="text-gray-600 max-w-2xl">
            We provide end-to-end technology services designed to solve complex business challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ backgroundColor: '#f4f4f4' }}
              className="bg-white p-10 flex flex-col h-full group transition-all"
            >
              <div className="text-ibm-blue mb-8 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-8 flex-grow leading-relaxed">
                {service.desc}
              </p>
              <a href="#" className="flex items-center gap-2 text-ibm-blue font-medium group-hover:gap-4 transition-all">
                Learn more <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    { title: 'Assess', desc: 'Comprehensive analysis of current systems and business goals.' },
    { title: 'Recommend', desc: 'Strategic roadmap and technology stack selection.' },
    { title: 'Implement', desc: 'Agile development and seamless integration phase.' },
    { title: 'Maintain', desc: 'Continuous optimization and 24/7 support infrastructure.' }
  ];

  return (
    <section id="approach" className="py-24 bg-ibm-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The CTI Approach</h2>
          <p className="text-gray-600">A proven methodology for digital success.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="text-8xl font-black text-gray-200 absolute -top-10 -left-4 z-0">
                0{idx + 1}
              </div>
              <div className="relative z-10 pt-4">
                <h3 className="text-2xl font-bold mb-4 border-b-2 border-ibm-blue pb-2 inline-block">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GlobalPresence = () => {
  const countries = ['USA', 'Singapore', 'France', 'UK', 'Italy', 'India'];
  
  return (
    <section id="impact" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold mb-6">Global Impact, <br />Local Expertise.</h2>
            <p className="text-gray-600 mb-8 text-lg">
              With a presence in 6 major global hubs, we bring international standards and local market understanding to every project.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {countries.map((country) => (
                <div key={country} className="flex items-center gap-3 p-4 bg-ibm-gray rounded-sm">
                  <CheckCircle2 className="text-ibm-blue w-5 h-5" />
                  <span className="font-medium">{country}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-square bg-ibm-blue/5 rounded-full flex items-center justify-center p-12">
              <Globe2 className="w-full h-full text-ibm-blue/20" />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-1/4 right-1/4 w-4 h-4 bg-ibm-blue rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, delay: 1, repeat: Infinity }}
                className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-ibm-blue rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, delay: 2, repeat: Infinity }}
                className="absolute top-1/2 left-1/3 w-5 h-5 bg-ibm-blue rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-ibm-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-ibm-blue flex items-center justify-center">
                <Cloud className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                Cloud Tech <span className="font-light">International</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-md mb-8">
              Empowering enterprises with cutting-edge software, cloud, and AI solutions. Serving global markets with excellence and integrity.
            </p>
            <div className="flex gap-4">
              {/* Social Placeholders */}
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-ibm-blue transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-white/20 rounded-full" />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-ibm-blue">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-ibm-blue">Contact</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li>contact@cloudtech.intl</li>
              <li>+1 (555) 000-CTI-0</li>
              <li>Global HQ: New York, USA</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Cloud Tech International. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Approach />
      <GlobalPresence />
      
      {/* CTA Section */}
      <section className="py-20 bg-ibm-blue text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to transform your enterprise?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join 100+ happy customers who have scaled their operations with Cloud Tech International.
          </p>
          <button className="bg-white text-ibm-blue px-10 py-4 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Schedule a Consultation
          </button>
        </div>
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] rotate-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
