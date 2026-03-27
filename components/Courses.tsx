"use client";

import { StaticImageData } from "next/image";
import Image from "next/image";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  User,
  Clock,
  Star,
  X,
  ChevronDown,
  ShoppingCart,
  UserCircle,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  Users,
   Share2,
  Copy,
  MessageCircle,
  Instagram,
  Facebook,
  Twitter
} from "lucide-react";




import Astro1 from "@/public/CourseImg/PanditAryanJi.png";
import Tarot1 from "@/public/CourseImg/Tarot/Tarot-1.jpg";
import Num1 from "@/public/CourseImg/Numorology/Num-1.jpg";
import Reki1 from "@/public/CourseImg/Reiki/Rek-1.jpg";
import Heal1 from "@/public/CourseImg/Pranik-Healing/Heal-1.jpg";
import Vastu1 from "@/public/CourseImg/Vastu-Shastra/vastu-1.jpg";
import { Jost } from "next/font/google";

// --- Types ---
interface Course {
  id: number;
  title: string;
  category: string;
  mentor: string;
  rating: number;
  reviews: number;
  duration: string;
  price: number;
  oldPrice: number | null;
  image: StaticImageData;
  date: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

type SortOption =
  | "Latest"
  | "Rating"
  | "Price: Low to High"
  | "Price: High to Low";

// --- Astrology Data ---
const CATEGORIES = [
  "Vedic Astrology",
  "Numerology",
  "Palmistry",
  "Vastu Shastra",
  "Tarot Reading",
  "Gemology",
];
const MENTORS = [
  "Pandit Aryan Upadhyay",
  "Madhvi Sharma",
];

const ASTROLOGY_COURSES: Course[] = [
  {
    id: 1,
    title: "Astrology",
    category: "Vedic Astrology",
    mentor: "Pandit Aryan Upadhyay",
    rating: 4.9,
    reviews: 2450,
    duration: "45 Hours",
    price: 8500,
    oldPrice: 12000,
    image: Astro1,
    date: "2024-03-15",
    description:
      "A comprehensive guide to understanding birth charts (Kundli), planetary positions, and Nakshatras. Perfect for those starting their spiritual journey.",
    level: "Beginner",
  },
  {
    id: 2,
    title: "Numerology",
    category: "Numerology",
    mentor: "Madhvi Sharma",
    rating: 4.7,
    reviews: 1120,
    duration: "12 Hours",
    price: 0,
    oldPrice: null,
    image: Num1,
    date: "2024-02-28",
    description:
      "Decode the secrets hidden in your date of birth and name. Learn how numbers influence destiny and career choices.",
    level: "Intermediate",
  },
  {
    id: 3,
    title: "The Art of Tarot Reading",
    category: "Tarot Reading",
    mentor: "Madhvi Sharma",
    rating: 4.8,
    reviews: 3100,
    duration: "20 Hours",
    price: 3200,
    oldPrice: 5000,
    image: Tarot1,
    date: "2024-03-01",
    description:
      "Connect with your intuition. This course covers Major and Minor Arcana, various spreads, and professional reading ethics.",
    level: "Beginner",
  },
  {
    id: 4,
    title: "Modern Vastu for Homes",
    category: "Vastu Shastra",
    mentor: "Pandit Aryan Upadhyay",
    rating: 4.6,
    reviews: 950,
    duration: "8 Hours",
    price: 4500,
    oldPrice: 6500,
    image: Vastu1,
    date: "2024-01-20",
    description:
      "Learn how to balance the five elements in your living space for prosperity, health, and harmony without structural changes.",
    level: "Advanced",
  },
  {
    id: 5,
    title: "Rekiki",
    category: "Reiki",
    mentor: "Pandit Aryan Upadhyay",
    rating: 4.9,
    reviews: 520,
    duration: "15 Hours",
    price: 0,
    oldPrice: null,
    image: Reki1,
    date: "2023-11-10",
    description:"An ancient science of hand reading. Study the mount types, major lines, and special signs like the mystic cross.",
    level: "Intermediate",
  },
  {
    id: 6,
    title: "Pranic Healing",
    category: "Pranic Healing",
    mentor: "Madhvi Sharma",
    rating: 4.5,
    reviews: 300,
    duration: "30 Hours",
    price: 15000,
    oldPrice: 20000,
    image: Heal1,
    date: "2024-03-12",
    description:"Connecting planetary health with physical well-being. Deep dive into Rashi-based anatomy and timing of health events.",
    level: "Advanced",
  },
];

// --- Shared Components ---

const PrimaryButton = ({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) => (
  <button
    onClick={onClick}
    className={`bg-[#8241fd] hover:bg-[#6b33d4] text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-[#8241fd]/25 active:scale-95 disabled:opacity-50 ${className}`}
  >
    {children}
  </button>
);

const Badge = ({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "accent";
}) => (
  <span
    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
      variant === "accent"
        ? "bg-[#8241fd] text-white"
        : "bg-white/90 text-[#8241fd] backdrop-blur-sm shadow-sm"
    }`}
  >
    {children}
  </span>
);

// const Navbar = () => (
//   <nav className="bg-[#11121d] text-white border-b border-white/5 sticky top-0 z-40">
//     <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
//       <div className="flex items-center gap-12">
//         <div className="flex items-center gap-2 group cursor-pointer">
//           <div className="bg-[#8241fd] p-2 rounded-xl rotate-12 group-hover:rotate-0 transition-transform">
//             <Sparkles className="w-6 h-6 text-white" />
//           </div>
//           <h1 className="text-2xl font-black tracking-tighter text-white">Astrology<span className="text-[#8241fd]">.</span></h1>
//         </div>
//         <div className="hidden lg:flex gap-8 text-sm font-semibold">
//           {["Home", "Courses", "Consultation", "Products", "Community"].map(link => (
//             <a key={link} href="#" className="text-gray-400 hover:text-[#8241fd] transition-colors">{link}</a>
//           ))}
//         </div>
//       </div>
//       <div className="flex items-center gap-4">
//         <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-xs font-bold text-gray-400 border border-white/10 hover:border-[#8241fd]/50 transition-all cursor-pointer">
//           <BookOpen className="w-4 h-4 text-[#8241fd]" />
//           My Learning
//         </div>
//         <div className="h-10 w-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:text-[#8241fd] cursor-pointer transition-colors relative">
//           <ShoppingCart className="w-5 h-5" />
//           <span className="absolute -top-1 -right-1 bg-[#8241fd] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
//         </div>
//         <div className="h-10 w-10 overflow-hidden border-2 border-[#8241fd] rounded-full cursor-pointer hover:scale-105 transition-transform">
//           <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="Profile" />
//         </div>
//       </div>
//     </div>
//   </nav>
// );

// --- Main App ---

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedMentor, setSelectedMentor] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("Latest");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showShare, setShowShare] = useState(false);

  const filteredCourses = useMemo(() => {
    const result = ASTROLOGY_COURSES.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.mentor.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCats.length === 0 || selectedCats.includes(course.category);
      const matchesMentor =
        selectedMentor === "All" || course.mentor === selectedMentor;
      const matchesPrice =
        priceRange === "All" ||
        (priceRange === "Free" && course.price === 0) ||
        (priceRange === "Paid" && course.price > 0);

      return matchesSearch && matchesCategory && matchesMentor && matchesPrice;
    });

    switch (sortBy) {
      case "Latest":
        result.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
        break;
      case "Rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "Price: Low to High":
        result.sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        result.sort((a, b) => b.price - a.price);
        break;
    }

    return result;
  }, [search, selectedCats, selectedMentor, priceRange, sortBy]);


    const shareUrl = typeof window !== "undefined" ? window.location.href : "";

const handleCopy = () => {
  navigator.clipboard.writeText(shareUrl);
};

const shareLinks = {
  whatsapp: `https://wa.me/?text=${encodeURIComponent(shareUrl)}`,
  twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`,
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
};





  return (
    <div className=" min-h-screen text-gray-100 font-poppins selection:bg-[#241323]/30 mt-10 bg-[url('/CourseImg/bgimg.jpg')] bg-center bg-no-repeat bg-cover bg-fixed">
      {/* <Navbar /> */}

      <main className="max-w-[1440px] mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
        {/* Advanced Filters Sidebar */}
        <aside className="lg:w-80 shrink-0">
          <div className="sticky top-28 space-y-6">
            <div className="bg-[#241323] rounded-[2rem] p-8 border border-white/5 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <Filter className="w-5 h-5 text-[#8241fd]" /> Filters
                </h3>
                <button
                  onClick={() => {
                    setSelectedCats([]);
                    setSelectedMentor("All");
                    setPriceRange("All");
                    setSearch("");
                  }}
                  className="text-xs font-bold text-[#8241fd] hover:text-[#a074ff] transition-colors"
                >
                  Reset
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-4 mb-10">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                  Course Stream
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() =>
                        setSelectedCats((prev) =>
                          prev.includes(cat)
                            ? prev.filter((c) => c !== cat)
                            : [...prev, cat],
                        )
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedCats.includes(cat)
                          ? "bg-[#8241fd] border-[#8241fd] text-white"
                          : "bg-white/5 border-white/10 text-gray-400 hover:border-[#8241fd]/50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mentors Dropdown */}
              <div className="space-y-4 mb-10">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                  Expert Mentor
                </label>
                <div className="relative group">
                  <select
                    value={selectedMentor}
                    onChange={(e) => setSelectedMentor(e.target.value)}
                    className="w-full appearance-none bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8241fd]/50 transition-all"
                  >
                    <option className="bg-[#8265b8]" value="All">
                      All Experts
                    </option>
                    {MENTORS.map((m) => (
                      <option key={m} value={m} className="bg-[#8265b8]">
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-4 w-4 h-4 text-gray-500 group-focus-within:rotate-180 transition-transform" />
                </div>
              </div>

              {/* Pricing Filter */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                  Investment
                </label>
                <div className="grid grid-cols-3 gap-2 bg-black/20 p-1.5 rounded-2xl border border-white/5">
                  {["All", "Free", "Paid"].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriceRange(p)}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                        priceRange === p
                          ? "bg-[#8241fd] text-white shadow-lg"
                          : "text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter Promo */}
            <div className="bg-gradient-to-br from-[#8241fd] to-[#5123a1] rounded-[2rem] p-8 text-white relative overflow-hidden group">
              <Sparkles className="absolute -right-4 -top-4 w-24 h-24 opacity-10 group-hover:rotate-12 transition-transform" />
              <h4 className="text-xl font-black leading-tight mb-2">
                Daily Horoscope Guide
              </h4>
              <p className="text-white/70 text-xs mb-6 font-medium">
                Get spiritual insights delivered to your inbox every morning.
              </p>
              <button className="w-full bg-white text-[#8241fd] py-3 rounded-xl font-bold text-sm hover:shadow-xl transition-all">
                Join Circle
              </button>
            </div>
          </div>
        </aside>

        {/* Content Section */}
        <section className="flex-1">
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-black text-white tracking-tight flex items-baseline gap-3">
                Academy{" "}
                <span className="text-[text] text-sm font-bold tracking-widest px-4 py-1.5 bg-[#8241fd] rounded-full">
                  {filteredCourses.length} Classes
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative group flex-1 md:w-80">
                <Search className="absolute left-5 top-4 w-4 h-4 text-gray-500 group-focus-within:text-[#8241fd] transition-colors" />
                <input
                  type="text"
                  placeholder="Search masters or topics..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-6 py-3.5 bg-[#161725] border border-white/5 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8241fd]/50 shadow-xl"
                />
              </div>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-[#161725] border border-white/5 rounded-2xl pl-6 pr-12 py-3.5 text-sm font-bold focus:outline-none shadow-xl cursor-pointer"
                >
                  <option>Latest</option>
                  <option>Rating</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-5 top-4 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Result Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="group bg-[#241323] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl hover:border-[#8241fd]/30 hover:-translate-y-2 transition-all duration-500 cursor-pointer"
                  onClick={() => setSelectedCourse(course)}
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full transition-transform duration-700 group-hover:scale-110 bg-cover bg-center"
                    />

                    </div>
                   


                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < Math.floor(course.rating) ? "fill-[#8241fd] text-[#8241fd]" : "text-gray-700"}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-black text-white">
                        {course.rating}
                      </span>
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                        ({course.reviews})
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-[#8241fd] transition-colors leading-snug">
                      {course.title}
                    </h3>

                    <div className="flex flex-col gap-3 mb-8">
                      <div className="flex items-center gap-3 text-gray-400">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#8241fd]/30 transition-colors">
                          <Users className="w-4 h-4 text-[#8241fd]" />
                        </div>
                        <span className="text-sm font-medium">
                          {course.mentor}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-400">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#8241fd]/30 transition-colors">
                          <Clock className="w-4 h-4 text-[#8241fd]" />
                        </div>
                        <span className="text-sm font-medium">
                          {course.duration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        {course.price === 0 ? (
                          <span className="text-2xl font-black text-green-500 uppercase tracking-tighter italic">
                            Free
                          </span>
                        ) : (
                          <div className="flex flex-col">
                            <span className="text-2xl font-black text-white">
                              ₹{course.price}
                            </span>
                            {course.oldPrice && (
                              <span className="text-xs text-gray-600 line-through font-bold">
                                ₹{course.oldPrice}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <PrimaryButton className="px-5 py-3 rounded-2xl text-xs cursor-pointer">
                        Start Path
                      </PrimaryButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#161725] rounded-[3rem] p-20 text-center border border-white/5">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-inner">
                <Search className="w-10 h-10 text-gray-600" />
              </div>
              <h3 className="text-3xl font-black text-white mb-2">
                Universe is silent.
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto font-medium">
                We couldn&apos;t find any courses matching these cosmic
                parameters.
              </p>
              <button
                onClick={() => {
                  setSelectedCats([]);
                  setSelectedMentor("All");
                  setPriceRange("All");
                  setSearch("");
                }}
                className="mt-8 text-[#8241fd] font-black uppercase text-sm tracking-widest hover:text-white transition-colors"
              >
                Reset Astral Alignment
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Modern Modal Overlay */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[#161725] rounded-[3rem] w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row border border-white/10 shadow-2xl animate-in zoom-in-95 duration-500">
            <div className="md:w-5/12 relative h-64 md:h-auto">
              <Image
                src={selectedCourse.image}
                alt={selectedCourse.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#161725] to-transparent opacity-60" />
              <div className="absolute top-8 left-8">
                <Badge variant="accent">{selectedCourse.category}</Badge>
              </div>
            </div>
            <div className="md:w-7/12 p-12 overflow-y-auto flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-4xl font-black text-white leading-[1.1]">
                  {selectedCourse.title}
                </h2>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all"
                >
                  <X className="w-6 h-6 text-[#8241fd]" />
                </button>
              </div>

              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 fill-[#8241fd] text-[#8241fd]" />
                  <span className="font-black text-2xl text-white">
                    {selectedCourse.rating}
                  </span>
                </div>
                <div className="h-4 w-px bg-white/10" />
                <span className="text-gray-400 font-bold tracking-widest uppercase text-xs">
                  ({selectedCourse.reviews} verified seekers)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="p-5 bg-white/5 rounded-3xl border border-white/5">
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">
                    Mentor
                  </p>
                  <p className="font-bold text-white flex items-center gap-2">
                    <User className="w-4 h-4 text-[#8241fd]" />{" "}
                    {selectedCourse.mentor}
                  </p>
                </div>
                <div className="p-5 bg-white/5 rounded-3xl border border-white/5">
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">
                    Duration
                  </p>
                  <p className="font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#8241fd]" />{" "}
                    {selectedCourse.duration}
                  </p>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed text-lg mb-10 flex-grow font-medium">
                {selectedCourse.description}
              </p>

                <div className="mt-auto pt-10 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative">
  <div>
    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-2">
      Course Investment
    </p>
    <div className="flex items-baseline gap-3">
      <span className="text-4xl font-black text-white">
        {selectedCourse.price === 0 ? "FREE" : `₹${selectedCourse.price}`}
      </span>
      {selectedCourse.oldPrice && (
        <span className="text-lg text-gray-600 line-through font-black">
          ₹{selectedCourse.oldPrice}
        </span>
      )}
    </div>
  </div>

  <div className="flex items-center gap-4 relative">
    
    {/* Share Button */}
    <button
      onClick={() => setShowShare(!showShare)}
      className="p-5 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
    >
      <Share2 className="w-6 h-6 text-[#8241fd]" />
    </button>

    {/* Enroll Button */}
    <PrimaryButton className="px-6 py-3 rounded-[2rem] text-lg flex items-center gap-3 group cursor-pointer">
      Enroll Now
      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
    </PrimaryButton>

    {/* Share Popup */}
    {showShare && (
      <div className="absolute bottom-20 right-0 w-64 bg-[#1c1d2e] border border-white/10 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in zoom-in-95">

        {/* Icons */}
        <div className="flex flex-col gap-4 mb-4">
          
          <button onClick={handleCopy} className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg">
            <Copy className="w-5 h-5 text-[#8241fd]" />
            <span className="text-sm text-white">Copy Link</span>
          </button>

          <a href={shareLinks.whatsapp} target="_blank" className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg">
            <MessageCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm text-white">WhatsApp</span>
          </a>

          <a href="#" className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg">
            <Instagram className="w-5 h-5 text-pink-500" />
            <span className="text-sm text-white">Instagram</span>
          </a>

          <a href={shareLinks.facebook} target="_blank" className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg">
            <Facebook className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-white">Facebook</span>
          </a>

          <a href={shareLinks.twitter} target="_blank" className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg">
            <Twitter className="w-5 h-5 text-sky-400" />
            <span className="text-sm text-white">Twitter</span>
          </a>
        </div>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search contact..."
          className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-gray-500 outline-none mb-3"
        />

        {/* Contacts */}
        <div className="flex flex-col gap-2 max-h-32 overflow-y-auto">
          {["Ayush", "Rahul", "Priya"].map((name) => (
            <button
              key={name}
              className="text-left text-sm text-gray-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg"
            >
              Send to {name}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>
</div>




              
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
