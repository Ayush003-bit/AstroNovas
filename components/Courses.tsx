
  "use client"

import { useState, useMemo, ReactNode } from "react"
import Image from "next/image"
import {
  Search,
  Clock,
  User,
  ChevronDown,
  Star,
  Filter,
  X,
  LayoutGrid,
  List as ListIcon,
  Calendar,
} from "lucide-react"

type Course = {
  id: number
  title: string
  mentor: string
  duration: number
  price: number
  originalPrice: number
  category: string
  rating: number
  date: string
  image: string
}

const COURSES: Course[] = [
  { id: 1, title: "Modern React with Redux", mentor: "Sarah Drasner", duration: 12, price: 2999, originalPrice: 4999, category: "Web Development", rating: 4.8, date: "2024-03-01", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop" },
  { id: 2, title: "Advanced UI/UX Design", mentor: "Gary Simon", duration: 8, price: 1499, originalPrice: 2499, category: "Designing", rating: 4.9, date: "2024-02-15", image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=400&h=250&fit=crop" },
  { id: 3, title: "Mastering Python for ML", mentor: "Andrew Ng", duration: 45, price: 5500, originalPrice: 8999, category: "AI/ML", rating: 4.7, date: "2024-01-10", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=250&fit=crop" },
  { id: 4, title: "Digital Marketing Masterclass", mentor: "Neil Patel", duration: 4, price: 0, originalPrice: 1999, category: "Marketing", rating: 4.5, date: "2024-03-10", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop" },
  { id: 5, title: "Flutter App Development", mentor: "Angela Yu", duration: 25, price: 3499, originalPrice: 5999, category: "App Development", rating: 4.6, date: "2023-12-01", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop" },
  { id: 6, title: "Business Strategy 101", mentor: "Seth Godin", duration: 3, price: 899, originalPrice: 1299, category: "Business", rating: 4.4, date: "2024-02-28", image: "https://images.unsplash.com/photo-1454165833767-027ffea7028c?w=400&h=250&fit=crop" },
  { id: 7, title: "Prompt Engineering Basics", mentor: "Andrew Ng", duration: 1, price: 0, originalPrice: 0, category: "AI/ML", rating: 4.9, date: "2024-03-05", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop" },
  { id: 8, title: "Node.js Backend Patterns", mentor: "Sarah Drasner", duration: 15, price: 4200, originalPrice: 6000, category: "Web Development", rating: 4.7, date: "2024-03-12", image: "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=400&h=250&fit=crop" },
]

const MENTORS = [...new Set(COURSES.map((c) => c.mentor))]
const CATEGORIES = ["Web Development","App Development","Marketing","Designing","Business","AI/ML"]

function FilterSection({
  title,
  children,
  isOpen = true,
}: {
  title: string
  children: ReactNode
  isOpen?: boolean
}) {
  const [expanded, setExpanded] = useState(isOpen)

  return (
    <div className="border-b border-slate-100 py-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full font-semibold text-slate-700 hover:text-blue-600"
      >
        {title}

        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  )
}

function CourseCard({ course }: { course: Course }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all flex flex-col h-full">
      <div className="relative aspect-video overflow-hidden">

        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded text-xs font-bold text-blue-600">
          {course.category}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">

        <h3 className="font-bold text-slate-800 text-lg mb-2">
          {course.title}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-yellow-400">

            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(course.rating) ? "fill-current" : ""
                }`}
              />
            ))}

          </div>

          <span className="text-xs text-slate-500">{course.rating}</span>
        </div>

        <div className="space-y-2 mb-6">

          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <User className="w-4 h-4" />
            {course.mentor}
          </div>

          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Clock className="w-4 h-4" />
            {course.duration} Hours
          </div>

        </div>

        <div className="mt-auto pt-4 border-t flex justify-between">

          <div>
            <span className="text-xl font-bold">
              {course.price === 0 ? "Free" : `₹${course.price}`}
            </span>

            {course.price > 0 && (
              <div className="text-sm text-gray-400 line-through">
                ₹{course.originalPrice}
              </div>
            )}
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm">
            Enroll
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Page() {
  const [search, setSearch] = useState("")
  const [priceRange, setPriceRange] = useState("all")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("latest")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleFilter = (val: string, list: string[], setter: any) => {
    if (list.includes(val)) setter(list.filter((i) => i !== val))
    else setter([...list, val])
  }

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {

      const matchesSearch = course.title
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(course.category)

      let matchesPrice = true

      if (priceRange === "free") matchesPrice = course.price === 0
      else if (priceRange === "low") matchesPrice = course.price < 1000
      else if (priceRange === "mid") matchesPrice = course.price < 5000
      else if (priceRange === "high") matchesPrice = course.price >= 5000

      return matchesSearch && matchesCategory && matchesPrice
    }).sort((a, b) => {
      if (sortBy === "latest")
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    })
  }, [search, priceRange, selectedCategories, sortBy])

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Header */}

      <nav className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-2 font-bold text-xl">
            Skill<span className="text-blue-600">Up</span>
          </div>

          <div className="hidden md:block relative">

            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />

            <input
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-100 rounded-xl"
            />

          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Filter />
          </button>

        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8">

        {/* Sidebar */}

        <aside className="hidden lg:block w-72">

          <FilterSection title="Categories">

            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex gap-2 text-sm">

                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() =>
                    toggleFilter(cat, selectedCategories, setSelectedCategories)
                  }
                />

                {cat}

              </label>
            ))}

          </FilterSection>

        </aside>

        {/* Courses */}

        <main className="flex-1">

          <div className="flex justify-between mb-8">

            <h1 className="text-2xl font-bold">
              Featured Courses ({filteredCourses.length})
            </h1>

            <select
              className="border rounded-xl px-3 py-2"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
            </select>

          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}

          </div>

        </main>

      </div>
    </div>
  )
}