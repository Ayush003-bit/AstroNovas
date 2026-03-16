

  import { StaticImageData } from "next/image";

  import { CourseCategory } from "@/types/course";
  import Astro1 from "@/public/CourseImg/Astrology/AstroImg1.jpg"
  import Astro2 from "@/public/CourseImg/Astrology/AstroImg2.jpg"
  import Astro3 from "@/public/CourseImg/Astrology/AstroImg3.jpg"
  import Astro4 from "@/public/CourseImg/Astrology/AstroImg4.jpg"
  import Astro5 from "@/public/CourseImg/Astrology/AstroImg5.jpg"
  import Astro6 from "@/public/CourseImg/Astrology/AstroImg6.jpg"
  import Astro7 from "@/public/CourseImg/Astrology/AstroImg7.jpg"
   import Astro8 from "@/public/CourseImg/Astrology/AstroImg8.jpg"
    import Astro9 from "@/public/CourseImg/Astrology/AstroImg9 - Copy.jpg"
     import Astro10 from "@/public/CourseImg/Astrology/AstroImg10.jpg"


     import Tarot1 from "@/public/CourseImg/Tarot/Tarot-1.jpg"
      import Tarot2 from "@/public/CourseImg/Tarot/Tarot-2.jpg"
       import Tarot3 from "@/public/CourseImg/Tarot/Tarot-3.jpg"
        import Tarot4 from "@/public/CourseImg/Tarot/Tarot-4.jpg"
         import Tarot5 from "@/public/CourseImg/Tarot/Tarot-5.jpg"
          import Tarot6 from "@/public/CourseImg/Tarot/Tarot-6.jpg"
           import Tarot7 from "@/public/CourseImg/Tarot/Tarot-7.jpg"
           import Tarot8 from "@/public/CourseImg/Tarot/Tarot-8.jpg"
           import Tarot9 from "@/public/CourseImg/Tarot/Tarot-9.jpg"
           import Tarot10 from "@/public/CourseImg/Tarot/Tarot-10.jpg"


           
     import Num1 from "@/public/CourseImg/Numorology/Num-1.jpg"
     import Num2 from "@/public/CourseImg/Numorology/Num-2.jpg"
     import Num3 from "@/public/CourseImg/Numorology/Num-3.jpg"
     import Num4 from "@/public/CourseImg/Numorology/Num-4.jpg"
     import Num5 from "@/public/CourseImg/Numorology/Num-5.jpg"
     import Num6 from "@/public/CourseImg/Numorology/Num-6.jpg"
     import Num7 from "@/public/CourseImg/Numorology/Num-7.jpg"
     import Num8 from "@/public/CourseImg/Numorology/Num-8.jpg"
     import Num9 from "@/public/CourseImg/Numorology/Num-9.jpg"
     import Num10 from "@/public/CourseImg/Numorology/Num-10.jpg"

     import Hodo1 from "@/public/CourseImg/Hodoo/Hodoo-1.jpg"
      import Hodo2 from "@/public/CourseImg/Hodoo/Hodoo-2.jpg"
       import Hodo3 from "@/public/CourseImg/Hodoo/Hodoo-3.jpg"
        import Hodo4 from "@/public/CourseImg/Hodoo/Hodoo-4.jpg"
         import Hodo5 from "@/public/CourseImg/Hodoo/Hodoo-5.jpg"
          import Hodo6 from "@/public/CourseImg/Hodoo/Hodoo-6.jpg"
           import Hodo7 from "@/public/CourseImg/Hodoo/Hodoo-7.jpg"
            import Hodo8 from "@/public/CourseImg/Hodoo/Hodoo-8.jpg"
             import Hodo9 from "@/public/CourseImg/Hodoo/Hodoo-9.jpg"
              import Hodo10 from "@/public/CourseImg/Hodoo/Hodoo-10.jpg"

              import Reki1 from "@/public/CourseImg/Reiki/Rek-1.jpg"
              import Reki2 from "@/public/CourseImg/Reiki/Rek-2.jpg"
              import Reki3 from "@/public/CourseImg/Reiki/Rek-3.jpg"
              import Reki4 from "@/public/CourseImg/Reiki/Rek-4.jpg"
              import Reki5 from "@/public/CourseImg/Reiki/Rek-5.jpg"
              import Reki6 from "@/public/CourseImg/Reiki/Rek-6.jpg"
              import Reki7 from "@/public/CourseImg/Reiki/Rek-7.jpg"
              import Reki8 from "@/public/CourseImg/Reiki/Rek-8.jpg"
              import Reki9 from "@/public/CourseImg/Reiki/Rek-9.jpg"
              import Reki10 from "@/public/CourseImg/Reiki/Rek-10.jpg"

              import Vastu1 from "@/public/CourseImg/Vastu-Shastra/vastu-1.jpg"
              import Vastu2 from "@/public/CourseImg/Vastu-Shastra/vastu-2.jpg"
              import Vastu3 from "@/public/CourseImg/Vastu-Shastra/vastu-3.jpg"
              import Vastu4 from "@/public/CourseImg/Vastu-Shastra/vastu-4.jpg"
              import Vastu5 from "@/public/CourseImg/Vastu-Shastra/vastu-5.jpg"
              import Vastu6 from "@/public/CourseImg/Vastu-Shastra/vastu-6.jpg"
              import Vastu7 from "@/public/CourseImg/Vastu-Shastra/vastu-7.jpg"
              import Vastu8 from "@/public/CourseImg/Vastu-Shastra/vastu-8.jpg"
              import Vastu9 from "@/public/CourseImg/Vastu-Shastra/vastu-9.jpg"
              import Vastu10 from "@/public/CourseImg/Vastu-Shastra/vastu-10.jpg"

              import Heal1 from "@/public/CourseImg/Pranik-Healing/Heal-1.jpg"
              import Heal2 from "@/public/CourseImg/Pranik-Healing/Heal-2.jpg"
              import Heal3 from "@/public/CourseImg/Pranik-Healing/Heal-3.jpg"
              import Heal4 from "@/public/CourseImg/Pranik-Healing/Heal-4.jpg"
              import Heal5 from "@/public/CourseImg/Pranik-Healing/Heal-5.jpg"
              import Heal6 from "@/public/CourseImg/Pranik-Healing/Heal-6.jpg"
              import Heal7 from "@/public/CourseImg/Pranik-Healing/Heal-7.jpg"






  export const coursecategories: CourseCategory[] = [
             {
                id: "astrology",
                name: "Astrology",
                courses:[


                     {
  id: "astrology-1",
  category: "Astrology",
  title: "Beginner Astrology Mastery",
  author: "Dr. Rajesh Sharma",
  expertise: "Vedic Astrology",
  price: "2000",
  rating: "4.7",
  module: "12 Modules",
  duration: "6 Weeks",
  image: Astro1,
  description: "Learn birth charts, zodiac signs and planetary basics."
},
{
  id: "astrology-2",
  category: "Astrology",
  title: "Advanced Horoscope Reading",
  author: "Acharya Dev Mishra",
  expertise: "Predictive Astrology",
  price: "3000",
  rating: "4.8",
  module: "15 Modules",
  duration: "8 Weeks",
  image: Astro2,
  description: "Deep dive into planetary transits and predictions."
},
{
  id: "astrology-3",
  category: "Astrology",
  title: "Vedic Astrology Foundation",
  author: "Dr. Rajesh Sharma",
  expertise: "Vedic Astrology",
  price: "4000",
  rating: "4.6",
  module: "18 Modules",
  duration: "10 Weeks",
  image: Astro3,
  description: "Understand ancient Vedic astrology techniques."
},
{
  id: "astrology-4",
  category: "Astrology",
  title: "KP Astrology System",
  author: "Acharya R.K. Verma",
  expertise: "KP Astrology",
  price: "5000",
  rating: "4.7",
  module: "16 Modules",
  duration: "8 Weeks",
  image: Astro4,
  description: "Master the Krishnamurti Paddhati method."
},


          {
  id: "astrology-5",
  category: "Astrology",
  title: "Beginner Astrology Mastery",
  author: "Dr. Mahesh Sharma",
  expertise: "Vedic Astrology",
  price: "2100",
  rating: "4.7",
  module: "12 Modules",
  duration: "6 Weeks",
  image: Astro5,
  description: "Learn birth charts, zodiac signs and planetary basics."
},
{
  id: "astrology-6",
  category: "Astrology",
  title: "Advanced Horoscope Reading",
  author: "Acharya Dev Singh",
  expertise: "Predictive Astrology",
  price: "3000",
  rating: "4.8",
  module: "15 Modules",
  duration: "8 Weeks",
  image: Astro6,
  description: "Deep dive into planetary transits and predictions."
},
{
  id: "astrology-7",
  category: "Astrology",
  title: "Vedic Astrology Foundation",
  author: "Dr. Jay Sharma",
  expertise: "Vedic Astrology",
  price: "4000",
  rating: "4.6",
  module: "18 Modules",
  duration: "10 Weeks",
  image: Astro7,
  description: "Understand ancient Vedic astrology techniques."
},
{
  id: "astrology-8",
  category: "Astrology",
  title: "KP Astrology System",
  author: "Acharya R.K. Verma",
  expertise: "KP Astrology",
  price: "5000",
  rating: "4.7",
  module: "16 Modules",
  duration: "8 Weeks",
  image: Astro8,
  description: "Master the Krishnamurti Paddhati method."
},
{
  id: "astrology-9",
  category: "Astrology",
  title: "Vedic Astrology Foundation",
  author: "Dr. Ananya Mishra",
  expertise: "Vedic Astrology",
  price: "4000",
  rating: "4.6",
  module: "18 Modules",
  duration: "10 Weeks",
  image: Astro9,
  description: "Understand ancient Vedic astrology techniques."
},

{
  id: "astrology-10",
  category: "Astrology",
  title: "KP Astrology System",
  author: "Acharya Rahul Ji",
  expertise: "KP Astrology",
  price: "5000",
  rating: "4.7",
  module: "16 Modules",
  duration: "8 Weeks",
  image: Astro10,
  description: "Master the Krishnamurti Paddhati method."
}




                   
                   


                     
    
    
    
    
    
    
    
                ]
                    
                
             },


               {
                id: "tarot",
                name: "Tarot",
                courses:[


                  {
  id: "tarot-1",
  category: "Tarot",
  title: "Tarot Fundamentals: Beginner to Pro",
  author: "Sonia Mehra",
  expertise: "Tarot Card Reading",
  price: "2999",
  rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
  image: Tarot1,
  description:
    "Learn the complete foundation of Tarot reading including card meanings, spreads, intuition development, and real-life practice sessions."
},
{
  id: "tarot-2",
  category: "Tarot",
  title: "Mastering Major Arcana Secrets",
  author: "Sonia Mehra",
  expertise: "Tarot Interpretation",
  price: "3999",
  rating: "4.7",
  module: "11 Modules",
  duration: "6 Weeks",
  image: Tarot2,
  description:
    "Deep dive into the 22 Major Arcana cards and uncover their spiritual symbolism, life lessons, and predictive power."
},

                    
  {
    id: "tarot-3",
     category: "Tarot",
    title: "Minor Arcana Interpretation Course",
    author: "Sonam Mehra",
     expertise: "Tarot Interpretation",
    price: "2500",
    rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot3,
    description:
      "Understand suits, elements, numbers, and court cards to confidently interpret detailed Tarot readings."
  },


  {
    id: "tarot-4",
    category: "Tarot",
    title: "Professional Tarot Reader Certification",
     author: "Sonam Mehra",
     expertise: "Tarot Interpretation",
    price: "4500",
    rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot4,
    description:
      "Become a certified Tarot reader and start offering paid consultations with structured reading methods."
  },
  {
    id: "tarot-5",
     category: "Tarot",
    title: "Love & Relationship Tarot Reading",
     author: "Acharya Aman Ji",
     expertise: "Tarot Interpretation",
    price: "1999",
     rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot5,
    description:
      "Specialized Tarot techniques to analyze compatibility, soulmate connections, breakups, and relationship guidance."
  },

  {
    id: "tarot-6",
     category: "Tarot",
    title: "Career & Finance Tarot Guidance",
     author: "Acharya Aman Ji",
     expertise: "Tarot Interpretation",
    price: "3800",
     rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot6,
    description:
      "Learn how to use Tarot cards to predict career growth, job changes, promotions, and financial opportunities."
  },
  {
    id: "tarot-7",
    category: "Tarot",
     author: "Acharya Aman Ji",
     expertise: "Tarot Interpretation",
    title: "Advanced Tarot Spreads & Layouts",
    price: "1500",
     rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot7,
    description:
      "Master complex Tarot spreads including Celtic Cross, Horseshoe spread, and custom layout creation."
  },
  {
    id: "tarot-8",
     category: "Tarot",
    title: "Intuitive Tarot Reading Development",
    author: "Acharya Aman Ji",
     expertise: "Tarot Interpretation",
    price: "2000",
     rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot8,
    description:
      "Enhance your psychic intuition and connect deeply with Tarot energy for powerful and accurate readings."
  },
  {
    id: "tarot-9",
     category: "Tarot",
    title: "Tarot for Healing & Energy Work",
     author: "Acharya Aman Ji",
     expertise: "Tarot Interpretation",
    price: "2500",
     rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot9,
    description:
      "Combine Tarot with chakra healing and energy balancing techniques for spiritual transformation."
  },
  {
    id: "tarot-10",
     category: "Tarot",
    title: "Tarot Business & Client Handling Mastery",
    author: "Acharya Aman Ji",
    expertise: "Tarot Interpretation",
    price: "3499",
    rating: "4.7",
   module: "12 Modules",
   duration: "5 Weeks",
    image: Tarot10,
    description:
      "Learn how to build your Tarot brand, attract clients, price your services, and grow your spiritual business."
  }

                   
                ]
                    
                
             },


               {
                id: "numerology",
                name: "Numerology",
                courses:[

                    {
  id: "Numo-1",
  category: "Numerology",
  title: "Numerology Fundamentals: Beginner Level",
  author: "Dr. Kunal Arora",
  expertise: "Numerology",
  price: "1999",
  rating: "4.5",
  module: "9 Modules",
  duration: "4 Weeks",
  image: Num1,
  description:
    "Learn the core principles of numerology including life path numbers, destiny numbers, and personality traits through numbers."
},

                             
  {
    id: "Numo-2",
     category: "Numerology",
    title: "Mastering Life Path Numbers",
    author: "Dr. Anmol Arora",
  expertise: "Numerology",
    price: "2499",
     rating: "4.5",
  module: "8 Modules",
  duration: "6 Weeks",
    image: Num2,
    description:
      "Deep dive into life path numbers and understand how they influence career, relationships, and life purpose."
  },

     {
    id: "Numo-3",
     category: "Numerology",
     title: "Mastering Life Path Numbers",
    author: "Dr. Ajay Sharma",
    expertise: "Numerology",
    price: "2499",
    rating: "4.5",
    module: "7 Modules",
    duration: "5 Weeks",
    image: Num2,
    description:
      "Deep dive into life path numbers and understand how they influence career, relationships, and life purpose."
  },


  {
    id: "Numo-4",
     category: "Numerology",
    title: "Advanced Numerology Predictions",
     author: "Dr. Aatul Arora",
    expertise: "Numerology",
    price: "3499",
     rating: "4.5",
    module: "9 Modules",
    duration: "8 Weeks",
    image: Num4,
    description:
      "Explore advanced prediction techniques using personal year numbers, pinnacles, and karmic lessons."
  },
  {
    id: "Numo-5",
     category: "Numerology",
    title: "Relationship Compatibility Numerology",
    author: "Dr. Amit",
    expertise: "Numerology",
    price: "2299",
     rating: "4.5",
    module: "10 Modules",
    duration: "9 Weeks",
    image: Num5,
    description:
      "Understand compatibility between partners using numbers and discover harmony or challenges in relationships."
  },

  {
    id: "Numo-6",
     category: "Numerology",
    title: "Mobile Number & Vehicle Numerology",
    author: "Dr. Ankur",
    expertise: "Numerology",
    price: "1799",
    rating: "4.5",
    module: "10 Modules",
    duration: "9 Weeks",
    image: Num6,
    description:
      "Learn how numbers influence mobile numbers, vehicle registration numbers, and daily life energies."
  },

  {
    id: "Numo-7",
     category: "Numerology",
    title: "Business & Wealth Numerology",
     author: "Dr. Ravindra",
    expertise: "Numerology",
    price: "3999",
     rating: "4.5",
    module: "10 Modules",
    duration: "9 Weeks",
    image: Num7,
    description:
      "Discover how numerology can attract wealth, growth, and long-term financial stability in business."
  },

  {
    id: "Numo-8",
     category: "Numerology",
    title: "Karmic Debt & Destiny Number Secrets",
     author: "Dr. Ravindra",
    expertise: "Numerology",
    price: "2699",
     rating: "4.5",
    module: "10 Modules",
    duration: "9 Weeks",
    image: Num8,
    description:
      "Understand karmic debt numbers, master numbers, and their powerful impact on life’s journey."
  },

  {
    id: "Numo-9",
     category: "Numerology",
    title: "Professional Numerologist Certification",
     author: "Dr. Ravindra",
    expertise: "Numerology",
    price: "4999",
     rating: "4.5",
    module: "10 Modules",
    duration: "9 Weeks",
    image: Num9,
    description:
      "Become a certified numerologist and start offering professional consultations with confidence."
  },
  {
    id: "Numo-10",
     category: "Numerology",
    title: "Numerology for Spiritual Growth",
     author: "Dr. Ravindra",
    expertise: "Numerology",
    price: "2599",
     rating: "4.5",
    module: "10 Modules",
    duration: "9 Weeks",
    image: Num10,
    description:
      "Use numerology as a spiritual tool to align your energy, purpose, and higher consciousness."
  }



                ]
                    
                
             },


               {
                id: "Hodoo",
                name: "Hodoo",
                courses:[

                    {
  id: "hoodoo-1",
  category: "Hoodoo",
  title: "Hoodoo Fundamentals: Rootwork Basics",
  author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
  price: "2499",
  rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
  image: Hodo1,
  description:
    "Learn the foundational principles of Hoodoo rootwork, spiritual traditions, altar setup, and ethical practice."
},

                      
  {
    id: "hodoo-2",
     category: "Hoodoo",
    title: "Candle Magic & Spell Crafting",
    author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "2199",
    rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo2,
    description:
      "Master the art of candle magic, color symbolism, petition papers, and effective spell techniques for manifestation."
  },
  {
    id: "hodoo-3",
     category: "Hoodoo",
    title: "Protection & Cleansing Rituals",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "1999",
     rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo3,
    description:
      "Learn powerful protection spells, spiritual baths, floor washes, and cleansing rituals to remove negative energies."
  },
  {
    id: "hodoo-4",
     category: "Hoodoo",
    title: "Money Drawing & Prosperity Work",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "2999",
     rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo4,
    description:
      "Discover traditional Hoodoo methods for attracting wealth, job opportunities, and financial abundance."
  },
  {
    id: "hodoo-5",
     category: "Hoodoo",
    title: "Love & Attraction Rootwork",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "2699",
     rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo5,
    description:
      "Understand love spells, honey jar rituals, reconciliation work, and attraction practices using Hoodoo traditions."
  },
  {
    id: "hodoo-6",
    category: "Hoodoo",
    title: "Herbs, Oils & Spiritual Tools",
    author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "2399",
     rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo6,
    description:
      "Explore the use of magical herbs, condition oils, powders, mojo bags, and their spiritual significance."
  },
  {
    id: "hodoo-7",
    category: "Hoodoo",
    title: "Advanced Rootwork & Spell Timing",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "3499",
    rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo7,
    description:
      "Learn advanced spell timing, moon phases, planetary hours, and how to strengthen ritual outcomes."
  },
  {
    id: "hodoo-8",
        category: "Hoodoo",
    title: "Ancestor Work & Spirit Communication",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "3299",
     rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo8,
    description:
      "Develop techniques for honoring ancestors, setting ancestral altars, and connecting with guiding spirits."
  },
  {
    id: "hodoo-9",
    category: "Hoodoo",
    title: "Curse Removal & Spiritual Defense",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "2899",
     rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo9,
    description:
      "Learn safe and ethical methods for breaking curses, reversing negativity, and spiritual defense practices."
  },
  {
    id: "hodoo-10",
    category: "Hoodoo",
    title: "Professional Hoodoo Practitioner Certification",
     author: "Marcus Elijah",
  expertise: "Rootwork & Spiritual Practices",
    price: "4999",
         rating: "4.6",
  module: "10 Modules",
  duration: "5 Weeks",
    image: Hodo10,
    description:
      "Become a certified Hoodoo practitioner and start offering spiritual consultations professionally."
  }


                ]
             },

               {
                id: "reiki",
                name: "Reiki",
                courses:[


                    {
  id: "reiki-1",
  category: "Reiki",
  title: "Reiki Level 1: Self-Healing Certification",
  author: "Meera Kapoor",
  expertise: "Energy Healing",
  price: "2999",
  rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
  image: Reki1,
  description:
    "Learn the fundamentals of Reiki healing, energy channels, chakra balancing, and self-healing techniques."
},

                    
  {
    id: "reiki-2",
     category: "Reiki",
    title: "Reiki Level 2: Practitioner Training",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "3999",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki2,
    description:
      "Advance your Reiki journey with sacred symbols, distance healing methods, and professional practice techniques."
  },
  {
    id: "reiki-3",
     category: "Reiki",
    title: "Reiki Master Level Certification",
    author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "5999",
    rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki3,
    description:
      "Become a Reiki Master and learn advanced symbols, attunement processes, and how to teach Reiki to others."
  },
  {
    id: "reiki-4",
    category: "Reiki",
    title: "Chakra Healing with Reiki",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "2499",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki4,
    description:
      "Deep dive into chakra cleansing, energy alignment, and emotional healing using Reiki energy flow."
  },
  {
    id: "reiki-5",
     category: "Reiki",
    title: "Reiki for Stress & Anxiety Relief",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "2199",
    rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki5,
    description:
      "Learn calming Reiki techniques to reduce stress, balance emotions, and promote inner peace."
  },
  {
    id: "reiki-6",
     category: "Reiki",
    title: "Distance Healing & Energy Transmission",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "3499",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki6,
    description:
      "Master remote healing practices and understand how to send Reiki energy across time and space."
  },

  {
    id: "reiki-7",
     category: "Reiki",
    title: "Crystal Healing with Reiki",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "2799",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki7,
    description:
      "Combine Reiki energy with powerful crystals to amplify healing and spiritual growth."
  },
  {
    id: "reiki-8",
     category: "Reiki",
    title: "Reiki for Physical Wellness",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "2599",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki8,
    description:
      "Apply Reiki techniques for physical well-being, pain management, and holistic body healing."
  },
  {
    id: "reiki-9",
    category: "Reiki",
    title: "Professional Reiki Healer Certification",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "4999",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki9,
    description:
      "Become a certified professional Reiki healer and start offering healing sessions to clients."
  },
  {
    id: "reiki-10",
    category: "Reiki",
    title: "Reiki Business & Client Management",
     author: "Meera Kapoor",
  expertise: "Energy Healing",
    price: "3299",
     rating: "4.8",
  module: "12 Modules",
  duration: "6 Weeks",
    image: Reki10,
    description:
      "Learn how to build your Reiki brand, attract clients, manage bookings, and grow your healing practice."
  }


                ]
             },

               {
                id: "vastu shastra",
                name: "Vastu Shastra",
                courses:[


                    {
  id: "vastu-1",
  category: "Vastu Shastra",
  title: "Vastu Shastra Fundamentals",
  author: "Acharya Sunil Joshi",
  expertise: "Vastu Consultation",
  price: "2999",
  rating: "4.7",
  module: "11 Modules",
  duration: "5 Weeks",
  image: Vastu1,
  description:
    "Learn the basic principles of Vastu Shastra including directions, elements, energy flow, and home alignment."
},
                


  {
    id: "vastu-2",
     category: "Vastu Shastra",
     title: "Residential Vastu Planning",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
     price: "3499",
     rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu2,
    description:
      "Understand how to design and align residential spaces according to Vastu principles for harmony and prosperity."
  },

  {
    id: "vastu-3",
     category: "Vastu Shastra",
    title: "Commercial & Office Vastu",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "3999",
    rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu3,
    description:
      "Apply Vastu techniques to offices, shops, and commercial properties to enhance growth and financial success."
  },
  {
    id: "vastu-4",
     category: "Vastu Shastra",
    title: "Vastu for Wealth & Prosperity",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2799",
      rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu4,
    description:
      "Learn powerful Vastu remedies and placements to attract abundance, success, and financial stability."
  },
  {
    id: "vastu-5",
    category: "Vastu Shastra",
    title: "Vastu Remedies Without Demolition",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2599",
          rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu5,
    description:
      "Discover practical Vastu corrections and remedies that can be applied without structural changes."
  },

  {
    id: "vastu-6",
    category: "Vastu Shastra",
    title: "Vastu Remedies Without Demolition",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2599",
          rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu6,
    description:
      "Discover practical Vastu corrections and remedies that can be applied without structural changes."
  },


  {
    id: "vastu-7",
    category: "Vastu Shastra",
    title: "Vastu Remedies Without Demolition",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2599",
          rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu7,
    description:
      "Discover practical Vastu corrections and remedies that can be applied without structural changes."
  },

  {
    id: "vastu-8",
    category: "Vastu Shastra",
    title: "Vastu Remedies Without Demolition",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2599",
          rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu8,
    description:
      "Discover practical Vastu corrections and remedies that can be applied without structural changes."
  },

  {
    id: "vastu-9",
    category: "Vastu Shastra",
    title: "Vastu Remedies Without Demolition",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2599",
          rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu9,
    description:
      "Discover practical Vastu corrections and remedies that can be applied without structural changes."
  },

  {
    id: "vastu-10",
    category: "Vastu Shastra",
    title: "Vastu Remedies Without Demolition",
     author: "Acharya Sunil Joshi",
     expertise: "Vastu Consultation",
    price: "2599",
          rating: "4.7",
     module: "11 Modules",
     duration: "5 Weeks",
    image: Vastu10,
    description:
      "Discover practical Vastu corrections and remedies that can be applied without structural changes."
  },
  


                ]
             },



               

              
  ]
         
  