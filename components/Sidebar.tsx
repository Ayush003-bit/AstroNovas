

  "use client";

import { CourseCategory } from "@/types/course";

interface SidebarProps {
  categories: CourseCategory[];
  selectedCategory: string;
  onSelect: (id: string) => void;
}

export function Sidebar({
  categories,
  selectedCategory,
  onSelect,
}: SidebarProps) {
  return (
    <div className="w-full md:w-72 
                    md:h-[calc(100vh-160px)] 
                    md:sticky md:top-24
                    flex-shrink-0
                    bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
                    p-5 md:p-6
                    rounded-2xl
                    shadow-2xl
                    overflow-y-auto mb-10">

      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={`group block w-full text-left px-4 py-3 mb-4 rounded-xl font-medium
          transition-all duration-300 ease-in-out transform
          ${
            selectedCategory === category.id
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg scale-[1.03]"
              : "bg-white/10 text-gray-200 backdrop-blur-md hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white hover:shadow-lg hover:scale-[1.03]"
          }`}
        >
          <span className="relative z-10 font-Jost tracking-wide">
            {category.name}
          </span>
        </button>
      ))}

    </div>
  );
}

export default Sidebar;