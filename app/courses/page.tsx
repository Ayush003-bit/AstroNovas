
  "use client";
import { useState } from "react";
import { coursecategories } from "@/data/courses"
import Sidebar from "@/components/Sidebar"
import CourseList from "@/components/Courses"

export function CoursePage() {

    const [selectedCategory, setSelectedCategory] = useState(coursecategories[0].id);

    const currentCategory = coursecategories.find((cat)=> cat.id === selectedCategory);

    return(
        <div className="h-full
                        pt-24 pb-24
                        px-4 md:px-8
                        bg-gradient-to-br 
                        from-gray-100 via-gray-200 to-gray-100">

            <div className="flex flex-col md:flex-row 
                            gap-6 
                            max-w-7xl mx-auto">

                <Sidebar 
                    categories={coursecategories} 
                    selectedCategory={selectedCategory} 
                    onSelect={setSelectedCategory}
                />

                {
                    currentCategory && (
                        <CourseList courses={currentCategory.courses} />
                    )
                }

            </div>
        </div>
    )
}

export default CoursePage