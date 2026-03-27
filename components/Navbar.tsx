

  "use client"

import Link from "next/link"
import Image from "next/image" // Added Image import
import { ShoppingCart, UserCircle, Menu, X } from "lucide-react"
import { useState } from "react"

// Assuming your logo is saved in the public folder as /logo.png
import Logo from "@/public/NavImg/astrologo1.png"

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full h-[60px] z-50 bg-[#0f051d]/90 backdrop-blur-xl border-b border-white/5 text-white shadow-2xl transition-all duration-300 font-jost">

      {/* Navbar Container */}
      <div className="max-w-7xl mx-auto flex justify-between items-center h-full px-6 sm:px-8 lg:px-12">

        {/* LOGO SECTION */}
        <Link href="/" className="relative group flex items-center gap-3">
          {/* Subtle Glow behind logo */}
          <div className="absolute -inset-2 bg-purple-600/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="relative h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 transition-transform duration-500 group-hover:scale-110">
            <Image 
              src={Logo} 
              alt="Astrronovas Logo" 
              fill
              className="object-contain"
              priority
            />
          </div>
          
          {/* Optional: Keep name but smaller and more elegant next to logo on large screens */}
          <div className="hidden lg:block ml-2">
             <span className="block text-xs font-black uppercase tracking-[0.3em] text-fuchsia-400">Astrronovas</span>
             <span className="block text-[10px] text-amber-200/60 uppercase tracking-widest font-serif italic">School of Mmystiics</span>
          </div>
        </Link>

        {/* DESKTOP MENU (Updated Colors to match your Mystic theme) */}
        <div className="hidden md:flex items-center gap-8 text-[13px] font-bold uppercase tracking-widest">
          {[
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
            { name: "Consultation", path: "/consultation" },
            { name: "Products", path: "/products" },
            {name: "Blog", path: "/blog"}
          ].map((item) => (
            <Link key={item.name} href={item.path} className="relative group transition duration-300 hover:text-fuchsia-400">
              {item.name}
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-fuchsia-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          <div className="flex items-center gap-4 ml-4 border-l border-white/10 pl-8">
            <Link href="/products/cart" className="transition duration-300 hover:scale-110 hover:text-fuchsia-400 relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-fuchsia-600 text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">0</span>
            </Link>

            <Link href="/profile" className="transition duration-300 hover:scale-110 hover:text-fuchsia-400">
              <UserCircle size={22} />
            </Link>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="/products/cart" className="text-fuchsia-400">
             <ShoppingCart size={22} />
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 bg-white/5 rounded-lg border border-white/10 text-white"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU (Enhanced Glassmorphism) */}
      <div
        className={`md:hidden absolute top-[80px] left-0 w-full h-screen
        bg-[#0f051d]/98 backdrop-blur-2xl border-t border-white/5
        transition-all duration-500 ease-in-out
        ${menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        <div className="flex flex-col items-center gap-8 py-16 text-lg font-bold uppercase tracking-[0.2em]">
          {["Home", "Courses", "Consultation", "Products", "Profile"].map((item) => (
            <Link 
              key={item} 
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
              onClick={() => setMenuOpen(false)}
              className="hover:text-fuchsia-400 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar