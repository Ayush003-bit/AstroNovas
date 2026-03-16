

  "use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import Image from "next/image"

import Img1 from "@/public/Slider/Slider1.jpg"
import Img2 from "@/public/Slider/Slider2.jpg"
import Img3 from "@/public/Slider/Slider3.jpg"

const images = [Img1, Img2, Img3]

export function Slider() {

return (

<div className="w-full mt-[70px] md:mt-6">

  <Swiper
modules={[Navigation, Pagination, Autoplay]}
spaceBetween={20}
slidesPerView={1}
navigation
pagination={{ clickable: true }}
autoplay={{
delay: 3000,
disableOnInteraction: false
}}
loop
className="overflow-hidden shadow-2xl rounded-xl custom-swiper"
>



{images.map((item, index) => (

<SwiperSlide key={index}>

<div className="relative w-full h-[260px] sm:h-[350px] md:h-[450px] lg:h-[550px] xl:h-[650px] overflow-hidden">

<Image
src={item}
alt={`Slider ${index}`}
fill
priority
className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-110"
/>

{/* Premium Gradient Overlay */}

<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>


{/* Glass Text Content */}

<div className="
absolute 
bottom-6 left-4
sm:bottom-10 sm:left-10
text-white 
max-w-[90%] sm:max-w-md
bg-white/10 backdrop-blur-md
p-4 sm:p-6
rounded-xl
border border-white/20
shadow-xl
transition duration-500
hover:bg-white/20
">

<h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 leading-tight">

Premium Astrology Products

</h2>

<p className="text-xs sm:text-sm md:text-base opacity-90">

Discover powerful gemstones, rudraksha and spiritual tools for your life.

</p>

</div>

</div>

</SwiperSlide>

))}

</Swiper>

</div>

)
}

export default Slider