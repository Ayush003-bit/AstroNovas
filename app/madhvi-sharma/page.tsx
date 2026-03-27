
  
  "use client";

  import AstrologerImg from "@/public/ConsultImg/Astrologer.jpeg"
  import Gallery1 from "@/public/ConsultImg/gal-1.jpg"
  import Gallery2 from "@/public/ConsultImg/gal-2.jpg"
  import Gallery3 from "@/public/ConsultImg/gal-3.jpg"
  import Gallery4 from "@/public/ConsultImg/gal-4.jpg"
  import Gallery5 from "@/public/ConsultImg/client-1.jpg"
import Gallery6 from "@/public/ConsultImg/client-2.jpg"
import Gallery7 from "@/public/ConsultImg/client-3.jpg"
import Gallery8 from "@/public/ConsultImg/client-4.jpg"
import Gallery9 from "@/public/ConsultImg/client-5.jpg"

  import Image from 'next/image';
import React, { useState, useRef } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Star, 
  Instagram, 
  Twitter, 
  Facebook,
  ChevronRight,
  Phone,
  Mail,
  ShoppingBag, ArrowLeft, ArrowRight,
  Search,
  Plus
} from 'lucide-react';

/**
 * MADHVI SHARMA PROFILE & BOOKING PAGE
 * ------------------------------------
 * This page uses a single-file structure for simplicity.
 * Features: Smooth scroll to form, dynamic success state, and responsive gallery.
 */



export default function MadhviSharmaProfile() {
  const formRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const Gallery = [Gallery1, Gallery2, Gallery3, Gallery4, Gallery5, Gallery6, Gallery7, Gallery8, Gallery9]

  // Smooth scroll handler
  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Logic to reset after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#0f051d] text-stone-200 font-montserrat selection:bg-amber-500/30">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1506318137071-a8e063b4bc0a?auto=format&fit=crop&q=80" 
            alt="Deep Space" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f051d]/80 via-transparent to-[#0f051d]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 mb-6 drop-shadow-2xl">
            Madhvi Sharma
          </h1>
          <p className="text-xl md:text-2xl text-amber-100/80 tracking-widest uppercase mb-10">
            Professional Numerologist & Reiki Grandmaster
          </p>
          <button 
            onClick={scrollToForm}
            className="px-10 py-4 border-2 border-amber-200 text-amber-200 hover:bg-amber-200 hover:text-[#0f051d] transition-all duration-300 rounded-full font-bold uppercase tracking-widest text-sm cursor-pointer"
          >
            Consult Now
          </button>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section className="py-24 bg-[#0f051d]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          {/* Image Left */}
          <div className="flex-1 w-full max-w-md">
            <div className="relative rounded-2xl p-2 border border-amber-200/20 bg-white/5">
              <Image
                src={AstrologerImg} 
                alt="Madhvi Sharma" 
                className="rounded-xl w-full h-[500px] object-cover transition-all duration-700"
              />
            </div>
          </div>
          {/* Data Right */}
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-100 leading-tight">
              Bridging the Divine <br /> Through Numbers & Energy
            </h2>
            <div className="space-y-4 text-stone-400 text-lg leading-relaxed">
              <p>
                With over two decades of experience, Madhvi Sharma has helped thousands navigate their life path using the ancient wisdom of Numerology and the healing power of Reiki.
              </p>
              <p>
                Her unique approach combines mathematical precision with intuitive energy healing, providing a holistic blueprint for career, health, and spiritual alignment.
              </p>
            </div>
            <button 
              onClick={scrollToForm}
              className="group flex items-center gap-3 bg-amber-200 text-[#0f051d] px-8 py-4 rounded-lg font-bold hover:bg-white transition-all cursor-pointer"
            >
              Start Your Journey <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION (Why Consult With Her) */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80')] bg-fixed bg-cover opacity-20" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: "1995", label: "20+ Years Experience" },
              { val: "4500", label: "Reports Added" },
              { val: "1200+", label: "Personal Alerts" },
              { val: "20k", label: "Happy Customers" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2 group">
                <div className="text-3xl md:text-4xl font-bold text-white group-hover:text-amber-200 transition-colors">{stat.val}</div>
                <div className="text-[10px] md:text-xs tracking-[0.2em] text-amber-100/60 uppercase font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONSULTATION BOOKING FORM */}
      <section ref={formRef} className="py-24 bg-[#0f051d]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-[#1a0b2e] border border-amber-200/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            
            {isSubmitted ? (
              <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                <CheckCircle2 size={80} className="mx-auto text-green-400 mb-6" />
                <h3 className="text-3xl font-bold text-white mb-2">Booking Successful!</h3>
                <p className="text-stone-400">Madhvi will connect with you shortly via the stars (and email).</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-amber-100 mb-10 text-center">Reserve Your Session</h2>
                <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500 ml-1">Full Name</label>
                    <input required type="text" className="w-full bg-[#0f051d] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-200 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500 ml-1">Email Address</label>
                    <input required type="email" className="w-full bg-[#0f051d] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-200 transition-colors" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500 ml-1">Phone Number</label>
                    <input required type="tel" className="w-full bg-[#0f051d] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-200 transition-colors" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500 ml-1">Your Zodiac</label>
                    <select className="w-full bg-[#0f051d] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-200 transition-colors appearance-none">
                      {['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'].map(z => (
                        <option key={z} value={z.toLowerCase()}>{z}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500 ml-1">Date</label>
                    <input required type="date" className="w-full bg-[#838383] text-white border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-200 transition-colors"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500 ml-1">Time</label>
                    <input required type="time" className="w-full bg-[#838383] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-200 transition-colors" />
                  </div>
                  <button type="submit" className="md:col-span-2 mt-4 bg-gradient-to-r from-amber-200 to-yellow-500 text-[#0f051d] py-4 rounded-xl font-bold uppercase tracking-widest hover:opacity-90 transition-opacity cursor-pointer">
                    Book Consultation
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>


        
    {/* 6. TESTIMONIALS (Small, Elegant Cards) */}
<section className="py-24 bg-[#0f051d]">
  <div className="container mx-auto px-6 max-w-5xl">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-2 text-amber-100 italic">Enlightened Experiences</h2>
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent mx-auto"></div>
    </div>

    {/* Using a grid that stays tight even on large screens */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          className="relative bg-white/[0.03] backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-amber-500/40 transition-all duration-500 group overflow-hidden"
        >
          {/* Subtle Glow Effect on Hover */}
          <div className="absolute -inset-px bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          {/* Star Rating - Smaller & Tighter */}
          <div className="flex gap-0.5 mb-3">
            {[...Array(5)].map((_, s) => (
              <Star key={s} size={12} className="fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Testimonial Text - Smaller Font for 'Small Card' feel */}
          <p className="text-stone-300 text-sm leading-relaxed italic mb-6 relative z-10">
            &quot;The session with Madhvi was transformative. Her insights into my numbers gave me the confidence to switch my career path.&quot;
          </p>

          {/* User Info - Compact Layout */}
          <div className="flex items-center gap-3 relative z-10 border-t border-white/5 pt-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-full border border-amber-500/20 p-0.5">
                <img
                  src={`https://i.pravatar.cc/150?u=${i}`} 
                  alt="Client" 
                  className="rounded-full grayscale group-hover:grayscale-0 transition-all"
                />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white text-xs">Client Name {i + 1}</h4>
              <p className="text-[9px] text-amber-100/40 uppercase tracking-tighter">
                Consulted 2026
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      
    </div>
  );
}