


   import Stone from "@/public/ProductsImg/Stones/Gemstone-rings-pendants.png"
import Image from "next/image"
import { DollarSign, LayoutGrid } from "lucide-react"

import { StaticImageData } from "next/image"

interface Stone {
  id: number,
  image: StaticImageData,
  title: string,
  price: string,
  category: string,
  description: string
}

export function DisplayProducts() {

  const stoneData: Stone[] = [
    {
      id: 1,
      image: Stone,
      title: "Gemstones",
      price: "399",
      category: "Stones",
      description: "Gemstone rings and pendants are jewelry pieces featuring astrological gemstones that are believed to influence planetary energies."
    }
  ]

  return (
    <div className="flex justify-center items-center py-12 px-4">

      <div className="w-full max-w-6xl">

        {
          stoneData.map((item) => (

            <div
              key={item.id}
              className="
              flex flex-col md:flex-row
              justify-center items-center
              gap-10 md:gap-16
              bg-gradient-to-r from-indigo-50 via-white to-indigo-50
              p-6 md:p-10
              rounded-3xl
              border border-gray-200
              shadow-lg
              transition-all duration-500
              hover:shadow-2xl
              "
            >

              {/* IMAGE */}

              <div
                className="
                bg-white
                rounded-2xl
                shadow-md
                p-4
                overflow-hidden
                transition duration-500
                hover:shadow-xl
                "
              >

                <Image
                  className="
                  w-[250px] h-[250px]
                  sm:w-[300px] sm:h-[300px]
                  md:w-[350px] md:h-[350px]
                  object-contain
                  rounded-xl
                  transition duration-500
                  hover:scale-110
                  "
                  src={item.image}
                  alt="Products Data"
                />

              </div>

              {/* TEXT CONTENT */}

              <div className="w-full md:max-w-[600px] text-center md:text-left">

                <h1 className="
                text-2xl md:text-3xl
                font-bold
                py-2
                bg-gradient-to-r from-indigo-600 to-purple-600
                bg-clip-text
                text-transparent
                ">
                  {item.title}
                </h1>

                <p className="text-sm py-1 font-semibold flex items-center justify-center md:justify-start gap-2 text-gray-700">
                  <DollarSign size={18} />
                  {item.price}
                </p>

                <p className="text-sm py-2 font-semibold flex items-center justify-center md:justify-start gap-2 text-gray-700">
                  <LayoutGrid size={18} />
                  {item.category}
                </p>

                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>

                <div className="py-6">

                  <button
                    className="
                    px-8 py-3
                    bg-gradient-to-r from-indigo-600 to-purple-600
                    text-white
                    rounded-full
                    font-medium
                    shadow-md
                    transition-all duration-300
                    hover:scale-105
                    hover:shadow-xl
                    hover:from-indigo-700
                    hover:to-purple-700
                    "
                  >
                    View More
                  </button>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default DisplayProducts


