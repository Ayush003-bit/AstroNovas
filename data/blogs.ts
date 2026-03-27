
   import { StaticImageData } from "next/image"
import blog1 from "@/public/blogImg/AstroImg1.jpg"
import blog2 from "@/public/blogImg/AstroImg2.jpg"
import blog3 from "@/public/blogImg/AstroImg3.jpg"
import blog4 from "@/public/blogImg/AstroImg4.jpg"
import blog5 from "@/public/blogImg/AstroImg5.jpg"
import blog6 from "@/public/blogImg/AstroImg6.jpg"
import blog7 from "@/public/blogImg/AstroImg7.jpg"
import blog8 from "@/public/blogImg/AstroImg8.jpg"
import blog9 from "@/public/blogImg/AstroImg9 - Copy.jpg"



    interface FAQ {
           question: string,
           answer: string
    }


 interface blog {
         id: number,
         image: StaticImageData,
         slug: string,
         title: string,
         introduction: string,
         details: string,
         category: string,
         description: string,
         writer: string,
         rating: string,
         faq:FAQ[] 
              
         

   }



   export const blogData: blog[] = [
  {
    id: 1,
    image: blog1,
    slug: "unlocking-the-secrets-of-your-zodiac-sign",
    title: "Unlocking the Secrets of Your Zodiac Sign",
    description: "Discover how your zodiac sign influences your personality, relationships, and life decisions.",
    introduction: "Your zodiac sign is more than just a daily horoscope. It represents your core personality, strengths, and challenges based on your birth date.",
    details: "Each zodiac sign is associated with specific traits, ruling planets, and elements like fire, water, air, and earth. These factors influence how you think, behave, and interact with others. Understanding your zodiac sign can help you make better life decisions, improve relationships, and discover your true potential.",
    category: "Zodiac",
    writer: "Ananya Sharma",
    rating: "4.7",
    faq: [
      { question: "What is a zodiac sign?", answer: "A zodiac sign is determined by your birth date and reflects your personality traits." },
      { question: "How many zodiac signs are there?", answer: "There are 12 zodiac signs in astrology." },
      { question: "Does zodiac really affect personality?", answer: "Many believe zodiac signs influence behavior and personality traits." },
      { question: "What are elements in zodiac?", answer: "Fire, Earth, Air, and Water are the four elements associated with zodiac signs." },
      { question: "Can zodiac predict the future?", answer: "Zodiac gives guidance but does not guarantee exact predictions." }
    ]
  },
  {
    id: 2,
    image: blog2,
    slug: "mercury-retrograde-myth-or-reality",
    title: "Mercury Retrograde Myth or Reality",
    description: "Learn what really happens during Mercury retrograde and how it affects communication and travel.",
    introduction: "Mercury retrograde is one of the most talked-about astrological events, often blamed for chaos and confusion.",
    details: "During Mercury retrograde, the planet appears to move backward in the sky. Astrologically, this period is linked with miscommunication, travel delays, and technical issues. While some consider it a myth, others believe it’s a time for reflection, revisiting decisions, and slowing down.",
    category: "Vastu",
    writer: "Rahul Verma",
    rating: "4.5",
    faq: [
      { question: "What is Mercury retrograde?", answer: "It is when Mercury appears to move backward in the sky." },
      { question: "Does it really affect life?", answer: "Some believe it impacts communication and travel." },
      { question: "How often does it happen?", answer: "It occurs about 3-4 times a year." },
      { question: "Should I avoid decisions?", answer: "It’s better to double-check decisions during this period." },
      { question: "Is it dangerous?", answer: "No, it’s just a phase, not something to fear." }
    ]
  },
  {
    id: 3,
    image: blog3,
    slug: "understanding-your-birth-chart",
    title: "Understanding Your Birth Chart",
    description: "A beginner-friendly guide to decoding your natal chart and planetary positions.",
    introduction: "Your birth chart is a cosmic snapshot of the sky at the exact moment you were born.",
    details: "A birth chart includes the positions of planets, houses, and zodiac signs. Each element reveals insights into your personality, career, relationships, and life path. Learning to read your chart helps you understand your strengths and challenges in a deeper way.",
    category: "Birth",
    writer: "Sneha Kapoor",
    rating: "4.8",
    faq: [
      { question: "What is a birth chart?", answer: "It is a map of planetary positions at your birth time." },
      { question: "Why is it important?", answer: "It helps understand personality and life path." },
      { question: "Do I need exact birth time?", answer: "Yes, accurate time gives better results." },
      { question: "What are houses?", answer: "They represent different areas of life." },
      { question: "Can I read it myself?", answer: "Yes, with basic astrology knowledge." }
    ]
  },
  {
    id: 4,
    image: blog4,
    slug: "zodiac-love-compatibility-guide",
    title: "Zodiac Love Compatibility Guide",
    description: "Find out which zodiac signs match best in love, friendship, and marriage.",
    introduction: "Love compatibility in astrology helps you understand how well two zodiac signs connect.",
    details: "Some zodiac signs naturally complement each other, while others may face challenges. Compatibility is based on elements, ruling planets, and personality traits. Understanding this can improve relationships and help build stronger emotional connections.",
    category: "Love",
    writer: "Amit Joshi",
    rating: "4.6",
    faq: [
      { question: "What is zodiac compatibility?", answer: "It shows how well two signs match." },
      { question: "Are opposites compatible?", answer: "Sometimes opposites attract and balance each other." },
      { question: "Does it guarantee success?", answer: "No, relationships need effort beyond astrology." },
      { question: "Best match for Aries?", answer: "Leo and Sagittarius are often compatible." },
      { question: "Can incompatible signs work?", answer: "Yes, with understanding and communication." }
    ]
  },
  {
    id: 5,
    image: blog5,
    slug: "how-planets-influence-your-daily-life",
    title: "How Planets Influence Your Daily Life",
    description: "Explore how planetary movements shape your emotions, career, and opportunities.",
    introduction: "Planetary movements constantly influence your thoughts, actions, and emotions.",
    details: "Each planet governs specific aspects of life—Mercury affects communication, Venus influences love, and Mars drives energy. Their positions and transits can impact daily decisions, moods, and long-term opportunities.",
    category: "Planets",
    writer: "Priya Mehta",
    rating: "4.4",
    faq: [
      { question: "Do planets affect daily life?", answer: "Astrology suggests they influence behavior and events." },
      { question: "Which planet affects career?", answer: "Saturn and Jupiter play major roles." },
      { question: "What is a transit?", answer: "It’s the movement of planets in the sky." },
      { question: "Can planets affect mood?", answer: "Yes, especially the Moon." },
      { question: "Is this scientifically proven?", answer: "It is based on belief systems, not science." }
    ]
  },
  {
    id: 6,
    image: blog6,
    slug: "choosing-the-right-gemstone-for-you",
    title: "Choosing the Right Gemstone for You",
    description: "A guide to selecting gemstones based on your zodiac sign for luck and protection.",
    introduction: "Gemstones are believed to bring positivity, protection, and balance based on your zodiac sign.",
    details: "Each gemstone is associated with specific planetary energies. Wearing the right gemstone can enhance positive traits and reduce negative influences. However, proper consultation is often recommended before choosing one.",
    category: "Gemstones",
    writer: "Karan Malhotra",
    rating: "4.7",
    faq: [
      { question: "Do gemstones really work?", answer: "Many believe they influence energy and luck." },
      { question: "How to choose a gemstone?", answer: "Based on zodiac or expert advice." },
      { question: "Can I wear any gemstone?", answer: "Not all gemstones suit everyone." },
      { question: "How to wear gemstones?", answer: "Usually in rings or pendants." },
      { question: "Are they expensive?", answer: "Prices vary based on quality and type." }
    ]
  },
  {
    id: 7,
    image: blog7,
    slug: "yearly-horoscope-predictions-2026",
    title: "Yearly Horoscope Predictions 2026",
    description: "Detailed predictions for all zodiac signs covering career, health, and relationships.",
    introduction: "The year 2026 brings new opportunities, challenges, and transformations for every zodiac sign.",
    details: "Yearly horoscopes analyze planetary movements and predict trends in career, love, health, and finances. While not exact, they provide guidance to prepare and make informed decisions throughout the year.",
    category: "Career",
    writer: "Neha Singh",
    rating: "4.9",
    faq: [
      { question: "Are yearly horoscopes accurate?", answer: "They provide general guidance, not exact outcomes." },
      { question: "What areas are covered?", answer: "Career, health, relationships, and finance." },
      { question: "Should I depend on it?", answer: "Use it as guidance, not a rule." },
      { question: "Does it change yearly?", answer: "Yes, based on planetary positions." },
      { question: "Can it predict success?", answer: "It highlights opportunities, not guarantees." }
    ]
  },
  {
    id: 8,
    image: blog8,
    slug: "the-power-of-your-moon-sign",
    title: "The Power of Your Moon Sign",
    description: "Understand your emotional side by exploring the significance of your moon sign.",
    introduction: "Your moon sign represents your emotions, inner self, and subconscious mind.",
    details: "Unlike your sun sign, which defines your outer personality, the moon sign reveals how you feel and react emotionally. It plays a crucial role in relationships, mental health, and inner peace.",
    category: "Planets",
    writer: "Ritika Arora",
    rating: "4.5",
    faq: [
      { question: "What is a moon sign?", answer: "It reflects your emotional nature." },
      { question: "How is it different from sun sign?", answer: "Sun is personality, moon is emotions." },
      { question: "Why is it important?", answer: "It helps understand emotional behavior." },
      { question: "How to find moon sign?", answer: "Using birth date, time, and place." },
      { question: "Does it affect relationships?", answer: "Yes, it impacts emotional compatibility." }
    ]
  },
  {
    id: 9,
    image: blog9,
    slug: "best-careers-based-on-your-zodiac",
    title: "Best Careers Based on Your Zodiac",
    description: "Find career paths that align with your zodiac strengths and personality traits.",
    introduction: "Your zodiac sign can give insights into careers that match your natural strengths.",
    details: "Each zodiac sign has unique traits—Aries are leaders, Virgos are analytical, and Libras are creative. Choosing a career aligned with these traits can lead to satisfaction and success.",
    category: "Career",
    writer: "Vikas Tiwari",
    rating: "4.6",
    faq: [
      { question: "Can zodiac decide career?", answer: "It can guide based on personality traits." },
      { question: "Best career for Leo?", answer: "Leadership and creative roles suit Leo." },
      { question: "Is this reliable?", answer: "It’s a helpful guide, not a strict rule." },
      { question: "Can I change career?", answer: "Yes, personal choice matters most." },
      { question: "Does it guarantee success?", answer: "No, effort and skills matter more." }
    ]
  }
]