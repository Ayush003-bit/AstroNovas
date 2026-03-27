

   import { Instagram, Facebook, Twitter, Mail, Phone } from "lucide-react"

 export function Footer() {
    return(

          <div className="">

               <footer className="bg-[#0f051d] pt-20 pb-10 border-t border-white/5 font-poppins w-full">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-4">
              <h3 className="text-3xl font-jost text-amber-200 font-bold">Astrronovas School of Mmystiics</h3>
              <p className="text-stone-500 text-sm font-poppins">Navigating the cosmic landscape to find your inner light.</p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Offerings</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li className="hover:text-amber-200 cursor-pointer">Birth Chart Reading</li>
                <li className="hover:text-amber-200 cursor-pointer">Relationship Synastry</li>
                <li className="hover:text-amber-200 cursor-pointer">Solar Return Analysis</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Navigation</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li className="hover:text-amber-200 cursor-pointer">About Us</li>
                <li className="hover:text-amber-200 cursor-pointer">The Blog</li>
                <li className="hover:text-amber-200 cursor-pointer">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Connect</h4>
              <div className="flex gap-4">
                <Instagram className="text-stone-400 hover:text-amber-200 cursor-pointer" />
                <Twitter className="text-stone-400 hover:text-amber-200 cursor-pointer" />
                <Facebook className="text-stone-400 hover:text-amber-200 cursor-pointer" />
              </div>

                 <div className="flex flex-col gap-6 md:gap-4 mt-8">
  {/* Phone Number */}
  <a 
    href="tel:+917860513966" 
    className="group flex items-center gap-4 text-slate-400 hover:text-fuchsia-400 transition-all duration-300 w-fit mx-auto md:mx-0"
  >
    <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 group-hover:border-fuchsia-500/50 group-hover:shadow-[0_0_15px_rgba(192,38,211,0.2)] transition-all">
      <Phone size={16} className="text-fuchsia-500" />
    </div>
    <span className="text-sm font-medium tracking-wider">+91 7860513966</span>
  </a>

  {/* Email Address */}
  <a 
    href="mailto:astrronovasschoolofmmystiics@gmail.com" 
    className="group flex items-center gap-4 text-slate-400 hover:text-fuchsia-400 transition-all duration-300 w-fit mx-auto md:mx-0"
  >
    <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 group-hover:border-fuchsia-500/50 group-hover:shadow-[0_0_15px_rgba(192,38,211,0.2)] transition-all shrink-0">
      <Mail size={16} className="text-fuchsia-500" />
    </div>
    {/* break-all ensures the long email doesn't overflow on small phone screens */}
    <span className="text-sm font-medium tracking-tight break-all">
      astrronovasschoolofmmystiics@gmail.com
    </span>
  </a>
</div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 text-center text-xs text-stone-600 tracking-widest uppercase">
            ©Astrronovas School of Mmystiics. All Rights Reserved. Stay Cosmic.
          </div>
        </div>
      </footer>

          </div>

    )
}

export default Footer