import { StaticImageData } from "next/image"

  export interface Course {
        id: string,
        category: string,
        title: string,
        author: string,
        expertise: string,
        price: string,
        rating: string,
        module: string,
        duration: string,
        image: StaticImageData,
        description: string

  }


  export interface CourseCategory {
        id: string,
        name: string,
        courses: Course[]
  }
