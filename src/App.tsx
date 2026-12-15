/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Compass, 
  Phone, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Star, 
  Globe, 
  MessageCircle, 
  ArrowRight, 
  Send, 
  X,
  Menu,
  Plane,
  Building,
  FileText,
  Users,
  Ticket
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Flight & Hotel Booking',
    date: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);

  const whatsappNumber = "0907 264 3133";
  const whatsappUrl = "https://wa.me/2349072643133?text=Hello%20Deeking%20Travel,%20I%20want%20to%20plan%20a%20trip.";

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const copyPromptText = () => {
    const promptText = `Generate a simple travel consultation website named Deeking Travel with 6 sections, clean style, WhatsApp widget for number 0907 264 3133, text overlay on hero image using user passport/travel photos, and stable button positioning.`;
    navigator.clipboard.writeText(promptText);
    setPromptCopied(true);
    setTimeout(() => setPromptCopied(false), 3000);
  };

  const services = [
    {
      icon: Plane,
      title: "Flight Booking",
      description: "We help you find affordable airline tickets, compare flight times, and book your seats easily."
    },
    {
      icon: Building,
      title: "Hotel Reservations",
      description: "Find clean, comfortable, and well-rated hotels that fit your budget and travel plans."
    },
    {
      icon: Users,
      title: "Group Tours",
      description: "Join organized group trips or plan fun holiday tours with your friends, family, or colleagues."
    },
    {
      icon: Ticket,
      title: "Holiday Packages",
      description: "All-in-one travel packages that cover your transport, hotel stay, and guided activities."
    },
    {
      icon: FileText,
      title: "Visa Assistance",
      description: "Get clear guidance on travel document requirements, form filling, and appointment scheduling."
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Tell Us Your Plans",
      description: "Contact us via phone, WhatsApp, or our form to share where you want to go and your budget."
    },
    {
      step: "02",
      title: "We Plan Your Trip",
      description: "We find the best flight options, hotels, and activities that match what you need."
    },
    {
      step: "03",
      title: "Confirm & Book",
      description: "Review your travel plan with us and make your booking securely and easily."
    },
    {
      step: "04",
      title: "Enjoy Your Trip",
      description: "Pack your bags and travel with peace of mind. We are available to help you during your trip."
    }
  ];

  const testimonials = [
    {
      quote: "Deeking Travel helped my family book our summer beach holiday. Everything was smooth from flight booking to hotel check-in. Very helpful service!",
      author: "Grace Adebayo",
      title: "Teacher",
      location: "Abuja"
    },
    {
      quote: "I needed a quick weekend hotel booking and flight tickets for a business trip. Deeking Travel sorted everything out within an hour. Highly recommended!",
      author: "Chidi Okafor",
      title: "Business Owner",
      location: "Lagos"
    },
    {
      quote: "Planning our group tour was so easy with Deeking Travel. They gave us great recommendations and stayed within our budget.",
      author: "Fatima Bello",
      title: "Bank Officer",
      location: "Kano"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* HEADER / NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight text-white">Deeking Travel</span>
              <span className="block text-xs text-blue-400 font-medium">Travel Consultation</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-blue-400 transition-colors">About Us</a>
            <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-blue-400 transition-colors">Reviews</a>
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={whatsappUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>{whatsappNumber}</span>
            </a>
            <a 
              href="#contact" 
              className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-md transition-all transform active:scale-95"
            >
              Book a Trip
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-200 p-2"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-slate-900 border-b border-slate-800 px-6 py-6 space-y-4"
            >
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400">About Us</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400">Services</a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400">How It Works</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400">Reviews</a>
              <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-medium"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  <span>WhatsApp: {whatsappNumber}</span>
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="text-center py-3 rounded-xl bg-blue-600 text-white font-semibold"
                >
                  Book a Trip
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================================================== */}
      {/* SECTION 1: HERO SECTION (Text on top of user image) */}
      {/* ==================================================== */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image using user attached image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/aistudio/WhatsApp_Image_2026-12-15_at_4.16.58_AM_06f4be76.jpeg" 
            alt="Travel passports background" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/80" />
        </div>

        {/* Hero Content on top of image */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700 text-blue-400 text-xs font-medium uppercase tracking-wider mb-8 backdrop-blur-md">
              <Compass className="w-3.5 h-3.5" />
              <span>Reliable Travel Planning & Booking Help</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              Plan Your Next Trip with <span className="text-blue-400">Deeking Travel</span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-light mb-10 leading-relaxed">
              We help you plan vacations, book flights, find hotels, and organize family or group trips easily and without stress. Tell us where you want to go, and we will handle the details.
            </p>

            {/* CTA Buttons - stable positioning */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base shadow-lg transition-all text-center"
              >
                Book Your Trip Now
              </a>
              <a 
                href="#services"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-white font-medium text-base backdrop-blur-md transition-all text-center flex items-center justify-center gap-2 group"
              >
                <span>View Our Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Quick Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-800 max-w-4xl mx-auto">
              <div className="text-center">
                <span className="block text-3xl font-bold text-blue-400">500+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider mt-1 block">Happy Travelers</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-blue-400">50+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider mt-1 block">Travel Destinations</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-blue-400">24/7</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider mt-1 block">Customer Support</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-blue-400">100%</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider mt-1 block">Booking Assistance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* SECTION 2: ABOUT US (Using user attached image) */}
      {/* ==================================================== */}
      <section id="about" className="py-24 px-6 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold tracking-wider uppercase">
                <Users className="w-4 h-4" />
                <span>About Deeking Travel</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Your Trusted Partner for Simple and Affordable Travel Planning
              </h2>
              <p className="text-slate-300 font-light leading-relaxed">
                Planning a trip can be confusing and time-consuming. At Deeking Travel, we make travel planning easy for everyone. Whether you are traveling alone for business, taking your family on holiday, or planning a group tour with friends, we are here to help.
              </p>
              <p className="text-slate-400 font-light leading-relaxed">
                We take care of finding the best ticket prices, booking comfortable hotels, and organizing your schedule so you can relax and enjoy your journey from start to finish.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Affordable Rates</h4>
                    <p className="text-xs text-slate-400 mt-1">We help you get the best value for your travel budget.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Easy Communication</h4>
                    <p className="text-xs text-slate-400 mt-1">Talk to us anytime via phone or WhatsApp at {whatsappNumber}.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-800">
                <img 
                  src="/assets/aistudio/WhatsApp_Image_2026-12-15_at_4.16.57_AM__1__6a17c79f.jpeg" 
                  alt="Passports and travel documentation" 
                  className="w-full h-[450px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* SECTION 3: SERVICES */}
      {/* ==================================================== */}
      <section id="services" className="py-24 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider block mb-3">What We Do</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Our Travel Services</h2>
            <p className="text-slate-400 font-light">Practical travel support services designed to make your journey smooth and stress-free.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/40 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                    <p className="text-sm text-slate-300 font-light leading-relaxed">{service.description}</p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-blue-400 font-medium">Get Assistance</span>
                    <ChevronRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}

            {/* Extra Card for WhatsApp Direct Call */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-emerald-500/30 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Quick WhatsApp Chat</h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  Have questions about ticket prices or available travel dates? Chat directly with us on WhatsApp right now.
                </p>
              </div>
              <div className="mt-8 pt-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat {whatsappNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* SECTION 4: HOW IT WORKS (Using user attached image) */}
      {/* ==================================================== */}
      <section id="experience" className="py-24 px-6 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6">
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider block mb-3">Simple Steps</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How It Works</h2>
              <p className="text-slate-400 font-light">Getting your trip planned and booked is easy in four simple steps.</p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl h-64">
                <img 
                  src="/assets/aistudio/WhatsApp_Image_2026-12-15_at_4.16.57_AM_d2186923.jpeg" 
                  alt="Travel luggage and readiness" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="p-8 rounded-2xl bg-slate-900 border border-slate-800 relative group hover:border-blue-500/40 transition-all"
              >
                <div className="text-4xl font-bold text-blue-500/30 group-hover:text-blue-500/50 transition-colors mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* SECTION 5: CUSTOMER REVIEWS */}
      {/* ==================================================== */}
      <section id="testimonials" className="py-24 px-6 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider block mb-3">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">What Our Travelers Say</h2>
            <p className="text-slate-400 font-light">Read feedback from people who booked their trips with Deeking Travel.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-8 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-200 font-light leading-relaxed mb-6">"{test.quote}"</p>
                </div>
                <div className="pt-6 border-t border-slate-800">
                  <h4 className="font-bold text-white text-base">{test.author}</h4>
                  <p className="text-xs text-blue-400 mt-0.5">{test.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{test.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* SECTION 6: BOOKING FORM & FOOTER */}
      {/* ==================================================== */}
      <section id="contact" className="py-24 px-6 bg-slate-950 border-t border-slate-800 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider block mb-3">Contact Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Book Your Trip Today</h2>
            <p className="text-slate-400 font-light">Fill out the form below or contact us directly on WhatsApp at <span className="text-white font-semibold">{whatsappNumber}</span>.</p>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl relative overflow-hidden">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-blue-500/20 border border-blue-500 text-blue-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-white">Trip Request Received</h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{bookingForm.name}</span>. We have received your request and will contact you shortly to discuss your travel plans.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-medium mb-2">Your Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. John Doe"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-medium mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. johndoe@gmail.com"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-medium mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="08012345678"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-medium mb-2">Service Needed</label>
                    <select 
                      value={bookingForm.service}
                      onChange={(e) => setBookingForm({...bookingForm, service: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Flight & Hotel Booking">Flight & Hotel Booking</option>
                      <option value="Group Tour Planning">Group Tour Planning</option>
                      <option value="Holiday Package">Holiday Package</option>
                      <option value="Visa Assistance">Visa Assistance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-medium mb-2">Additional Notes or Questions</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us your travel dates, number of travelers, or any specific requests..."
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({...bookingForm, notes: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                  <p className="text-xs text-slate-400">
                    Your information is safe with us. We will respond promptly.
                  </p>
                  <button 
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <span>Submit Trip Request</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-xl tracking-tight text-white">Deeking Travel</span>
                <span className="block text-xs text-blue-400 font-medium">Travel Consultation</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Your reliable partner for affordable flight bookings, hotel reservations, and stress-free holiday planning.
            </p>
            <div className="pt-2">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: {whatsappNumber}</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white text-base mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-light">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Flight Booking</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Hotel Reservations</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Group Tours</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Holiday Packages</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Visa Assistance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-base mb-4">AI Studio Prompt Helper</h4>
            <p className="text-xs text-slate-400 font-light mb-4 leading-relaxed">
              Want to copy the AI Studio prompt used to generate this simple travel consultation website?
            </p>
            <button
              onClick={copyPromptText}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-blue-400 text-xs font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{promptCopied ? "Prompt Copied to Clipboard!" : "Copy AI Prompt for this Site"}</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Deeking Travel. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* ==================================================== */}
      {/* FLOATING WHATSAPP WIDGET (Number: 0907 264 3133) */}
      {/* ==================================================== */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group">
        <div className="hidden group-hover:flex items-center px-4 py-2 rounded-2xl bg-slate-900 border border-emerald-500/30 text-white text-xs shadow-xl">
          <span>Chat on WhatsApp: <strong className="text-emerald-400">{whatsappNumber}</strong></span>
        </div>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-600/50 hover:scale-110 transition-transform relative"
          aria-label="WhatsApp Contact"
        >
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping opacity-75" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full" />
          <MessageCircle className="w-7 h-7 text-white" />
        </a>
      </div>
    </div>
  );
}
