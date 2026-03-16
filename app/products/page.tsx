
  
"use client"

import { productsData } from "@/data/products";
import Slider from "@/components/ImageSlider";
import { useState } from "react";
import Image from "next/image";
import { Heart, DollarSign, ShoppingCart, Search, LayoutGrid, ShoppingBag, Star } from "lucide-react";
import DisplayProducts from "@/components/productsshow";

import Gem from "@/public/ProductsImg/Category/Gemstones-removebg.png"
import Rudra from "@/public/ProductsImg/Category/Rudraksha.png"
import Puja from "@/public/ProductsImg/Category/Puja-Sprituals-removebg.png"
import Rem from "@/public/ProductsImg/Category/Remedies-removebg.png"
import Yantra from "@/public/ProductsImg/Category/Yantra.png"
import Books from "@/public/ProductsImg/Category/books.png"
import List from "@/public/ProductsImg/Category/List.png"
import Braclet from "@/public/ProductsImg/Category/braclet.png"
import Mala from "@/public/ProductsImg/Rudraksha/Rudraksha-Mala.png"

import { StaticImageData } from "next/image";

interface Categories {
  id: number,
  name: string,
  image: StaticImageData
}

interface productShow {
  id: number,
  name: string,
  heading: string,
  description: string,
  image: StaticImageData
}

export function Products() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [liked, setLiked] = useState(false);

  const categoriesData: Categories[] = [
    { id: 1, name: "Gemstone", image: Gem },
    { id: 2, name: "Rudraksha", image: Rudra },
    { id: 3, name: "Remedies", image: Rem },
    { id: 4, name: "Spiritual", image: Puja },
    { id: 5, name: "Yantra", image: Yantra },
    { id: 6, name: "Books", image: Books },
    { id: 7, name: "Braclet", image: Braclet },
    { id: 8, name: "All", image: List }
  ]

  const productData: productShow[] = [
    {
      id: 1,
      name: "Rudraksha Mala",
      heading: "Divine Rudraksha Mala for Peace",
      description: "Rudraksha Mala is a powerful spiritual accessory used for meditation and prayers, believed to attract positivity, protection, and mental clarity.",
      image: Mala
    }
  ]

  const filterProducts = productsData.filter((product) => {
    const matchCategory = category === "All" || product.category === category
    const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch
  })

  return (
    <div className="w-full min-h-screen bg-white overflow-hidden">

      <Slider />

      {/* CATEGORY SECTION */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <p className="flex items-center text-sm text-gray-600">
          <LayoutGrid className="mr-2" size={18} /> Categories
        </p>

        <p className="text-2xl md:text-3xl font-bold">
          Browse By Category
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 py-8">

          {categoriesData.map((item) => (
            <div
              key={item.id}
              onClick={() => setCategory(item.name)}
              className="bg-indigo-50 p-3 rounded-xl shadow-md cursor-pointer 
              flex flex-col items-center justify-center
              transition hover:scale-105 hover:shadow-xl"
            >

              <Image
                src={item.image}
                alt="categories"
                className="w-14 h-14 object-contain"
              />

              <p className="text-xs md:text-sm text-center mt-2 font-medium">
                {item.name}
              </p>

            </div>
          ))}

        </div>

      </div>

      {/* FEATURE PRODUCT */}

      <div className="max-w-6xl mx-auto px-4">

        {productData.map((item) => (

          <div
            key={item.id}
            className="flex flex-col md:flex-row-reverse items-center gap-6
            bg-indigo-50 rounded-2xl shadow-xl p-6 md:p-10
            hover:shadow-2xl transition"
          >

            <Image
              src={item.image}
              alt="products"
              className="w-48 md:w-64 object-contain
              transition hover:scale-110"
            />

            <div className="md:w-2/3 text-center md:text-left">

              <p className="text-sm font-semibold text-gray-600">
                {item.name}
              </p>

              <p className="text-2xl md:text-3xl font-bold py-2">
                {item.heading}
              </p>

              <p className="text-gray-600 text-sm md:text-base md:w-3/4">
                {item.description}
              </p>

              <button className="mt-6 bg-indigo-700 text-white px-6 py-2 rounded-lg
              hover:bg-black hover:scale-105 transition shadow-md">
                View More
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* SEARCH SECTION */}

      <div className="max-w-6xl mx-auto px-4 mt-20 flex flex-col md:flex-row gap-6 items-center">

        <div className="relative w-full md:w-1/2">

          <input
            type="text"
            placeholder="Search Your Products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-full py-3 pl-5 pr-10
            outline-none shadow-md focus:ring-2 focus:ring-indigo-400"
          />

          <Search className="absolute right-4 top-3.5 text-gray-500" size={18} />

        </div>

        <div className="w-full md:w-1/3">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-full py-3 px-5
            shadow-md focus:ring-2 focus:ring-indigo-400"
          >

            <option value="All">Browse</option>
            <option value="Gemstone">Gemstones & Crystals</option>
            <option value="Rudraksha">Rudraksha Products</option>
            <option value="Remedies">Astrology Remedies</option>
            <option value="Puja">Puja & Spiritual Items</option>

          </select>

        </div>

      </div>

      {/* SHOP HEADING */}

      <div className="max-w-7xl mx-auto px-4 mt-20">

        <h1 className="flex items-center gap-2 text-gray-600">
          <ShoppingBag size={20} /> Shop
        </h1>

        <h1 className="text-2xl md:text-3xl font-bold">
          Our Featured Products
        </h1>

      </div>

      {/* PRODUCTS GRID */}

      <div className="max-w-7xl mx-auto px-4 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {filterProducts.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden
              hover:shadow-xl transition"
            >

              <div className="bg-gray-100 relative flex justify-center items-center p-4">

                <Heart
                  onClick={() => setLiked(!liked)}
                  className={`absolute top-3 right-3 cursor-pointer transition 
                  ${liked ? "text-red-500 fill-red-500 scale-125" : "text-gray-400"}`}
                />

                <Image
                  src={item.image}
                  alt="products"
                  className="w-40 h-40 object-contain"
                />

              </div>

              <div className="px-5 py-3">

                <p className="text-xs text-gray-500">
                  {item.sponsored}
                </p>

                <h2 className="text-lg font-semibold text-gray-700">
                  {item.title}
                </h2>

                <p className="flex items-center gap-2 text-sm text-gray-500">
                  {item.rating} <Star size={12} /> {item.order}
                </p>

                <p className="flex items-center text-sm text-gray-700 py-2">
                  <DollarSign size={14} />
                  {item.price}
                  <span className="text-green-600 ml-2">
                    {item.discount}
                  </span>
                </p>

                <p className="text-xs text-gray-500">
                  {item.description}
                </p>

              </div>

              <div className="flex justify-center pb-4">

                <button
                  className="flex items-center gap-2 bg-stone-700 text-white
                  px-6 py-2 rounded-full hover:bg-red-400 transition"
                >
                  Add to Cart <ShoppingCart size={16} />
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

      <DisplayProducts />

    </div>
  )
}

export default Products

