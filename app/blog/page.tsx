
  "use client"
import { blogData } from "@/data/blogs"
import  Image  from "next/image"
import { NotebookPen, ArrowRight, Search, Grid } from "lucide-react"
import { Star } from "lucide-react"
import { useState } from "react"
import { useRef } from "react"
import Link from "next/link"

   
  

  

     const categories = [
         {
            id:1,
            value: "Zodiac",

         },
         {
            id:2,
            value: "Vastu"
         },
         {id: 3, value: "Birth"},
         {id: 4, value: "Planets"},
         {id: 5, value: "Career"},
         {id: 6, value: "Love"},
         {id: 7, value: "Gemstones"}

         
     ]


     // Creating states for Search and Categories 

     






    export function Blog() {

        const [search, setSearch] = useState("");
      const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
      const blogSectionRef = useRef<HTMLDivElement | null>(null);


      const handleCheckBox = (category: string) => {
             const updatedCategories = selectedCategory.includes(category) 
             ? selectedCategory.filter((item)=> item !== category) : 
             [...selectedCategory, category]

             setSelectedCategory(updatedCategories)
      }


       const filterBlogsData = blogData.filter((blog)=> {
             const matchesCategory = selectedCategory.length === 0 || selectedCategory.includes(blog.category);
              
                const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase());

                return matchesCategory &&  matchesSearch;
       })


       // handle reset

       const handleReset = () => {
              setSearch('');
              setSelectedCategory([]);
       }

       // smooth scroll

       const scrollToBlog  = () => {
              blogSectionRef.current?.scrollIntoView({
                  behavior: "smooth"
              })
       }


      

       
     



           return(

                
  <div>
    {/* HERO SECTION */}

    <section className="relative w-full min-h-[80vh] md:min-h-screen flex items-center justify-center px-4 overflow-hidden">

  {/* Background Image */}
  <div className="absolute inset-0 bg-[url('/blogImg/blogpagebg.jpg')] bg-cover bg-center"></div>

  {/* Overlay Gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#0f051d]/90"></div>

  {/* Glow Effect */}
  <div className="absolute w-[300px] h-[300px] bg-fuchsia-500/20 blur-[120px] rounded-full top-10 left-10"></div>
  <div className="absolute w-[250px] h-[250px] bg-purple-500/20 blur-[120px] rounded-full bottom-10 right-10"></div>

  {/* Content */}
  <div className="relative z-10 w-full md:w-[70%] text-center font-jost">

    {/* Heading */}
    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
      Explore Our{" "}
      <span className="bg-gradient-to-r from-fuchsia-400 to-purple-500 text-transparent bg-clip-text font-semibold">
        Astrology Blogs
      </span>
    </h1>

    {/* Sub Text */}
    <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-300 px-2 sm:px-10">
      Discover powerful insights about zodiac signs, planets, and your destiny —
      written by expert astrologers.
    </p>

    {/* CTA Button */}
    <div className="mt-6 flex justify-center">
      <button onClick={scrollToBlog} className="bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-6 py-2 md:px-8 md:py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300 cursor-pointer">
        Explore Blogs
      </button>
    </div>

  </div>
</section>
   

    {/* MAIN SECTION */}
    <div ref={blogSectionRef} className="bg-[#0f051d] flex justify-center px-4">
      <div className="w-full max-w-7xl py-10 md:py-20 flex flex-col lg:flex-row gap-10">

        {/* BLOG GRID */}
        <div className="w-full lg:w-[70%] grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filterBlogsData.map((blog) => (
            <div
              key={blog.id}
              className="w-full bg-[#1a0b2e]/60 backdrop-blur-xl border border-white/10 rounded-lg shadow-xl text-white font-jost transition duration-300 hover:shadow-md hover:shadow-fuchsia-500/20 hover:outline-1 hover:outline-purple-400"
            >
              <Image
                className="h-[180px] w-full object-cover rounded-t-lg"
                src={blog.image}
                alt="blog"
              />

              <div>
                <p className="text-md text-amber-500 font-semibold px-5 py-2">
                  {blog.title}
                </p>

                <p className="px-5 py-2 text-sm font-light">
                  {blog.description}
                </p>

                <p className="flex items-center gap-2 text-sm font-light bg-green-500 ml-5 px-2 py-1 rounded-full w-fit">
                  {blog.rating}
                  <Star className="fill-white" size={15} />
                </p>

                <div className="flex flex-wrap justify-between items-center px-5 py-3 gap-3">
                  <p className="flex items-center gap-2 text-sm font-semibold bg-fuchsia-600 text-white px-3 py-1 rounded-full">
                    <NotebookPen size={18} />
                    {blog.writer}
                  </p>

                 <Link href={`/blog/${blog.slug}`}>

                   <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-1 rounded-full cursor-pointer hover:bg-fuchsia-600">
                    View
                    <ArrowRight className="stroke-[3]" size={15} />
                  </button>
                 
                 </Link>
                
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SIDEBAR */}
        <div className="w-full lg:w-[30%] flex justify-center font-jost">
          <div className="bg-[#1a0b2e] w-full sm:w-[80%] lg:w-[90%] h-auto lg:h-screen px-4 py-5 rounded-xl border border-purple-500 hover:border-fuchsia-500">

            {/* SEARCH */}
            <p className="flex items-center gap-2 text-md font-semibold py-3 text-white">
              <Search className="text-fuchsia-500" size={20} strokeWidth={2.5} />
              Search Blog
            </p>

            <div className="flex items-center gap-2 bg-gray-300 px-2 py-2 rounded-md">
              <input
                className="w-full text-sm outline-none bg-transparent"
                value={search}
                type="search"
                placeholder="Search"
                onChange={(e) => setSearch(e.target.value)}
              />
              <Search className="text-white bg-fuchsia-500 p-1 rounded-full" />
            </div>

            {/* CATEGORIES */}
            <div className="mt-4">
              <p className="flex items-center text-lg font-semibold gap-3 py-2 text-white">
                <Grid className="bg-fuchsia-500 p-1 rounded-md" />
                Categories
              </p>

              <div className="flex flex-col gap-3 px-2 py-4">
                {categories.map((cat) => (
                  <label key={cat.id} className="text-sm text-white flex items-center">
                    <input
                      className="mr-2"
                      type="checkbox"
                      checked={selectedCategory.includes(cat.value)}
                      onChange={() => handleCheckBox(cat.value)}
                    />
                    {cat.value}
                  </label>
                ))}
              </div>

              <button
                className="bg-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold cursor-pointer transition duration-300 hover:bg-fuchsia-400"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
)
              
           
    }

    export default Blog