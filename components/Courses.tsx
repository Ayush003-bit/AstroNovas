

  
  import { Course } from "@/types/course";
  import Image from "next/image";

interface CourseListProps {
  courses: Course[];
}

export function CourseList({ courses }: CourseListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {courses.map((course) => (
        <div
          key={course.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
        >
          {/* Gradient Glow Effect */}
          <div className=""></div>

                            <div className="relative h-52 w-full overflow-hidden">

                            <Image className="w-full bg-cover bg-center group-hover:scale-110 transition duration-500" src={course.image} alt="Astrology"/>
                               
                            </div>

          <div className="p-6 flex flex-col gap-3">

           <p>{course.category}</p>

            <h1 className="text-xl font-semibold text-gray-800">
              {course.title}
            </h1>

            <p>{course.author} <span>{course.expertise}</span></p>
            
            



            <p className="text-sm text-gray-500 font-light">
              Price:- {course.price}
            </p>

            <p>{course.rating}<span>{course.module}</span></p>
          
            <p>{course.duration}</p>

            <p className="text-sm text-gray-500 font-light font-Jost">
              {course.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CourseList;