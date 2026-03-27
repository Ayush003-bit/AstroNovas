"use client";
import { StaticImageData } from "next/image";
import React, { useState, useEffect } from "react";
import AstrologerImg from "@/public/ConsultImg/Astrologer.jpeg";
import BirthChart from "@/public/ConsultImg/birthchart.jpg";
import Predict from "@/public/ConsultImg/TransitPrediction.jpg";
import Client1 from "@/public/ConsultImg/client-1.jpg";
import Client2 from "@/public/ConsultImg/client-2.jpg";
import Client3 from "@/public/ConsultImg/client-3.jpg";
import Client4 from "@/public/ConsultImg/client-4.jpg";
import Client5 from "@/public/ConsultImg/client-5.jpg";

import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import {
  Moon,
  Star,
  Sun,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Users,
  Sparkles,
  Instagram,
  Twitter,
  Facebook,
  Phone,
  Mail,
} from "lucide-react";

/**
 * CONSULTATION PAGE COMPONENT
 * Stack: Next.js (App Router compatible), TypeScript, Tailwind CSS
 * * DESIGN NOTES:
 * - Palette: Deep Purple (#1a0b2e), Gold (#d4af37), Soft Rose (#eec9d2)
 * - Animations: Using Tailwind's 'transition-all' and 'group-hover' for interactivity.
 * - Responsive: Mobile-first approach using flex-col and md:flex-row.
 */

// --- Types ---
interface Testimonial {
  rating: number;
  id: number;
  name: string;
  role: string;
  text: string;
  image: StaticImageData;
}

interface FAQItem {
  question: string;
  answer: string;
}

export default function ConsultationPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // --- Mock Data ---
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Ram Bilas Sharma",
      role: "Real Estate",
      text: "The birth chart reading was life-changing. It gave me the clarity I needed for my business.",
      image: Client1,
      rating: 4
    },
    {
      id: 2,
      name: "Gajinder Yadav",
      role: "Owner Milk Factory",
      text: "Truly a mystical experience. The accuracy of the transit reading blew my mind.",
      image: Client2,
      rating: 4.5
    },
    {
      id: 3,
      name: "Ravindra Pathak",
      role: "Teacher",
      text: "I feel more aligned with my purpose than ever before. Highly recommended!",
      image: Client3,
      rating: 4.6
    },
    {
      id: 4,
      name: "Gopal Das",
      role: "Manager",
      text: "I feel more aligned with my purpose than ever before. Highly recommended!",
      image: Client4,
      rating: 5
    },
    {
      id: 5,
      name: "Avinash Mishra",
      role: "Businessman",
      text: "I feel more aligned with my purpose than ever before. Highly recommended!",
      image: Client5,
      rating: 4.2
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: "What do I need for a reading?",
      answer:
        "You will need your exact date, time, and place of birth for the most accurate natal chart analysis.",
    },
    {
      question: "Is this consultation recorded?",
      answer:
        "Yes, all Zoom consultations are recorded and sent to you within 24 hours.",
    },
    {
      question: "Can I ask specific questions?",
      answer:
        "Absolutely. We encourage you to bring 2-3 focused questions regarding career, love, or personal growth.",
    },
    {
      question: "How accurate are astrology predictions?",
      answer:
        "Astrology offers guidance based on planetary positions, but outcomes may vary with personal choices.",
    },
    {
      question:
        "What details are required for a personalized astrology reading?",
      answer:
        "Your date, time, and place of birth are needed to create an accurate birth chart.",
    },
  ];

  // Auto-slider logic for testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-[#0f051d] text-stone-200 selection:bg-gold-500/30 font-montserrat">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden border-b border-purple-900/30">
        {/* Background Universe Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80"
            alt="Universe Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f051d]/60 via-transparent to-[#0f051d]" />
        </div>

        <div className="container mx-auto px-6 z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side: Astrologer Data */}
          <div className="flex-1 text-center md:text-left space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 leading-tight">
              Embrace the <br /> Cosmic Flow
            </h1>
            <p className="text-lg md:text-xl text-stone-300 max-w-lg">
              Unlock the secrets written in the stars with Madhvi Sharma.
              Professional Numerologist and Rekie Grandmaster consultations
              tailored to your journey.
            </p>

            <Link href="/madhvi-sharma">
              <button className="px-8 py-4 bg-[#d4af37] text-[#0f051d] font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-95 uppercase tracking-widest text-sm cursor-pointer">
                Book a Reading
              </button>
            </Link>
          </div>

          {/* Right Side: Astrologer Image with Arch Frame */}
          <div className="flex-1 relative group">
            <div className="relative w-72 h-[450px] md:w-96 md:h-[550px] mx-auto overflow-hidden rounded-t-full border-2 border-amber-200/20 transition-transform duration-500 group-hover:scale-[1.02]">
              <Image
                src={AstrologerImg}
                alt="Astrologer"
                className="w-full h-full object-cover transition-all  duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] via-transparent to-transparent opacity-60" />
            </div>
            {/* Decorative Stars */}
            <Star
              className="absolute top-10 left-0 text-amber-200 animate-pulse"
              size={24}
            />
            <Star
              className="absolute bottom-20 right-0 text-amber-200 animate-pulse delay-700"
              size={16}
            />
          </div>
        </div>
      </section>

      {/* 2. SECOND SECTION (Image Left, Text Right) */}
      <section className="py-24 bg-[#0f051d]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
              <Image
                src={BirthChart}
                alt="Personalized Session"
                className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2 space-y-6">
            <h2 className="text-4xl font-semibold text-amber-100">
              Personalized Birth Chart Analysis
            </h2>
            <p className="text-stone-400 leading-relaxed">
              Understand your planetary placements and how they influence your
              personality, career, and relationships. Our master astrologers
              dive deep into your 12 houses to reveal your true potential.
            </p>
            <button className="flex items-center gap-2 text-amber-200 border-b border-amber-200/30 pb-1 hover:text-white hover:border-white transition-all cursor-pointer">
              View More <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. THIRD SECTION (Text Left, Image Right) */}
      <section className="py-24 bg-[#0f051d]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-semibold text-amber-100">
              Yearly Transit Predictions
            </h2>
            <p className="text-stone-400 leading-relaxed">
              Prepare for the shifts ahead. We analyze current planetary
              movements against your natal chart to identify windows of
              opportunity and periods for introspection.
            </p>
            <button className="flex items-center gap-2 text-amber-200 border-b border-amber-200/30 pb-1 hover:text-white hover:border-white transition-all cursor-pointer">
              View More <ChevronRight size={18} />
            </button>
          </div>
          <div className="flex-1">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
              <Image
                src={Predict}
                alt="Yearly Transit"
                className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (Responsive: Row on desktop, Column on mobile) */}
      <section className="py-24 bg-[#0f051d] border-y border-white/5">
        <div className="container mx-auto px-6 text-center max-w-6xl">
          {" "}
          {/* Increased max-w for row layout */}
          <h2 className="text-3xl font-bold mb-16 text-amber-100 uppercase tracking-widest">
            Why Choose Our Guidance
          </h2>
          {/* Changes: 
        - flex-col for mobile (default)
        - md:flex-row for medium screens and up
        - items-start for better vertical alignment in row mode 
    */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-8 justify-center items-start">
            {[
              {
                icon: <ShieldCheck size={40} />,
                title: "Certified Expertise",
                desc: "Over 15 years of experience in Hellenistic and Vedic traditions.",
              },
              {
                icon: <Users size={40} />,
                title: "1-on-1 Focused",
                desc: "Private sessions tailored specifically to your unique soul journey.",
              },
              {
                icon: <Sparkles size={40} />,
                title: "Holistic Approach",
                desc: "Combining celestial wisdom with practical, actionable life advice.",
              },
            ].map((item, i) => (
              <div key={i} className="group cursor-default flex-1 w-full">
                {" "}
                {/* flex-1 ensures equal width on desktop */}
                <div className="mx-auto w-20 h-20 mb-6 rounded-full bg-purple-900/40 flex items-center justify-center text-amber-200 transition-all duration-500 group-hover:bg-amber-200 group-hover:text-[#0f051d] group-hover:rotate-[360deg] shadow-[0_0_20px_rgba(147,51,234,0.2)] group-hover:shadow-amber-200/20">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-stone-400 leading-relaxed max-w-[280px] mx-auto text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SLIDER - Refined Small Card Layout */}
      <section className="py-20 overflow-hidden bg-[#0f051d]">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-xl md:text-2xl font-bold text-amber-100 uppercase tracking-[0.3em]">
              Voices of the Universe
            </h2>
            <div className="h-[1px] w-8 bg-amber-200/40 mx-auto"></div>
          </div>

          {/* Narrowed Slider Container (max-w-md for a smaller card feel) */}
          <div className="relative max-w-md mx-auto">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="min-w-full px-4">
                  {/* Small Card Layout */}
                  <div className="group relative bg-[#1a0b2e]/60 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-amber-200/30 transition-all duration-500 shadow-2xl flex flex-col items-center text-center">
                    {/* 1. Client Image (Top) */}
                    <div className="relative mb-6">
                      <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-amber-200/20 p-1 bg-gradient-to-b from-amber-200/20 to-transparent">
                        <Image
                          src={t.image}
                          alt={t.name}
                          width={80}
                          height={80}
                          className="w-full h-full rounded-full grayscale hover:grayscale-0 transition-all duration-700"
                        />
                      </div>
                      {/* Decorative element */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#0f051d] px-2">
                        <span className="text-amber-200/50 text-2xl font-serif leading-none">
                          “
                        </span>
                      </div>
                    </div>

                    {/* 2. Review Text */}
                    <p className="text-sm md:text-base text-stone-300 mb-6 leading-relaxed font-light italic">
                      {t.text}
                    </p>

                    {/* 3. Rating Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3 h-3 ${i < (t.rating || 5) ? "fill-amber-300" : "fill-white/10"}`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* 4. Name and Role */}
                    <div>
                      <h4 className="text-amber-100 font-semibold text-xs tracking-[0.2em] uppercase">
                        {t.name}
                      </h4>
                      <p className="text-[10px] text-stone-500 uppercase tracking-widest mt-1">
                        {t.role}
                      </p>
                    </div>

                    {/* Background Glow Effect */}
                    <div className="absolute inset-0 rounded-3xl bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl -z-10" />
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Progress Bar */}
            <div className="flex justify-center mt-10 gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1 transition-all duration-500 rounded-full ${
                    currentSlide === i
                      ? "bg-amber-200 w-8"
                      : "bg-white/10 w-2 hover:bg-white/30"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-24 bg-[#0f051d]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-amber-100">
            Curiosities & Answers
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-white/10">
                <button
                  className="w-full py-6 flex justify-between items-center text-left hover:text-amber-200 transition-colors cursor-pointer"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span className="text-lg font-medium">{faq.question}</span>
                  {activeFaq === i ? (
                    <ChevronDown className="rotate-180 transition-transform" />
                  ) : (
                    <ChevronDown className="transition-transform" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${activeFaq === i ? "max-h-40 pb-6" : "max-h-0"}`}
                >
                  <p className="text-stone-400">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
