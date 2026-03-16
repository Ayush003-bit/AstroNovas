
  
   "use client"

import Link from "next/link"
import { ShoppingCart, UserCircle, Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full h-[70px] z-50
                    bg-gray-900/90 backdrop-blur-xl
                    text-white shadow-lg">

      {/* Navbar Container */}

      <div className="max-w-7xl mx-auto flex justify-between items-center h-full px-5 sm:px-8 lg:px-12">

        {/* LOGO */}

        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide
                         bg-gradient-to-r from-indigo-400 to-purple-500
                         bg-clip-text text-transparent cursor-pointer">
            Astrology
          </h1>
        </div>

        {/* DESKTOP MENU */}

        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm md:text-base font-medium">

          <Link href="/" className="relative group transition duration-300">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px]
              bg-gradient-to-r from-indigo-400 to-purple-500
              transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link href="/courses" className="relative group transition duration-300">
            Courses
            <span className="absolute left-0 -bottom-1 w-0 h-[2px]
              bg-gradient-to-r from-indigo-400 to-purple-500
              transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link href="/consultation" className="relative group transition duration-300">
            Consultation
            <span className="absolute left-0 -bottom-1 w-0 h-[2px]
              bg-gradient-to-r from-indigo-400 to-purple-500
              transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link href="/products" className="relative group transition duration-300">
            Products
            <span className="absolute left-0 -bottom-1 w-0 h-[2px]
              bg-gradient-to-r from-indigo-400 to-purple-500
              transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/products/cart"
            className="transition duration-300 hover:scale-110 hover:text-indigo-400"
          >
            <ShoppingCart />
          </Link>

          <Link
            href="/profile"
            className="transition duration-300 hover:scale-110 hover:text-indigo-400"
          >
            <UserCircle />
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}

        <div className="md:hidden">

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="transition duration-300 hover:scale-110"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`md:hidden absolute top-[70px] left-0 w-full
        bg-gray-900/95 backdrop-blur-xl
        transition-all duration-300 ease-in-out
        ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >

        <div className="flex flex-col items-center gap-6 py-6 text-sm font-medium">

          <Link href="/" onClick={() => setMenuOpen(false)}
            className="hover:text-indigo-400 transition">
            Home
          </Link>

          <Link href="/courses" onClick={() => setMenuOpen(false)}
            className="hover:text-indigo-400 transition">
            Courses
          </Link>

          <Link href="/consultation" onClick={() => setMenuOpen(false)}
            className="hover:text-indigo-400 transition">
            Consultation
          </Link>

          <Link href="/products" onClick={() => setMenuOpen(false)}
            className="hover:text-indigo-400 transition">
            Products
          </Link>

          <Link
            href="/products/cart"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 hover:text-indigo-400 transition"
          >
            <ShoppingCart size={20} />
            Cart
          </Link>

          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 hover:text-indigo-400 transition"
          >
            <UserCircle size={20} />
            Profile
          </Link>

        </div>

      </div>

    </nav>
  )
}

export default Navbar