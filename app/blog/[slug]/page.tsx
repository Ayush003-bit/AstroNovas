
  "use client";

import { useParams } from "next/navigation";
import { blogData } from "@/data/blogs";
import Image from "next/image";
import Link from "next/link";
import { User, Share, NotebookPen, Star, ArrowRight } from "lucide-react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function BlogDetails() {
  const params = useParams();

  const blog = blogData.find((b) => b.slug === params.slug);

  if (!blog) {
    return (
      <div className="h-screen flex items-center justify-center text-xl font-semibold">
        Blog not found
      </div>
    );
  }

  return (
    <div className="w-full font-jost bg-[#0f051d] text-white">
      {/* HERO SECTION */}
      <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden mt-10">
        <Image
          src={blog.image}
          alt="hero"
          fill
          className="object-cover brightness-50"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold max-w-3xl leading-tight">
            {blog.title}
          </h1>
          <p className="mt-4 text-gray-300 text-sm md:text-base max-w-xl">
            Discover insights, ideas & deep knowledge
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
        {/* BLOG CONTENT */}
        <div className="space-y-6">
          <h1 className="text-2xl md:text-3xl font-semibold">
            {blog.title}
          </h1>

          <div className="bg-white/5 p-5 rounded-xl backdrop-blur-md border border-white/10">
            <h2 className="text-lg font-semibold mb-2">Introduction</h2>
            <p className="text-gray-300 leading-relaxed">
              {blog.introduction}
            </p>
          </div>

          <div className="bg-white/5 p-5 rounded-xl backdrop-blur-md border border-white/10">
            <h2 className="text-lg font-semibold mb-2">
              Power Of {blog.category}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {blog.description + blog.details}
            </p>
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="mt-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">FAQs</h2>

          <div className="space-y-4">
            {blog.faq.map((faq, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 p-4 rounded-lg hover:border-purple-500 transition"
              >
                <p className="font-semibold">{faq.question}</p>
                <p className="text-gray-400 mt-1">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AUTHOR + SHARE */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-10 gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2">
            <User size={18} />
            <span className="text-sm md:text-base">
              Written by <span className="font-semibold">{blog.writer}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Share size={18} /> Share
            </div>

            <div className="flex gap-3">
                <Link href={"https://www.instagram.com/astrronovas?igsh=MWF1aGpua3I1OW5odA=="}>
                        <FaInstagram className="text-pink-500 hover:scale-110 transition cursor-pointer" size={22} />
                </Link>
             
              <FaLinkedin className="text-blue-500 hover:scale-110 transition cursor-pointer" size={22} />
              <FaWhatsapp className="text-green-500 hover:scale-110 transition cursor-pointer" size={22} />
            </div>
          </div>
        </div>

        {/* RELATED BLOGS */}
        <div className="mt-12">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Related Blogs
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogData.slice(0, 3).map((b) => (
              <div
                key={b.id}
                className="group bg-[#1a0b2e]/60 border border-white/10 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-purple-500/20 transition duration-300"
              >
                <div className="overflow-hidden">
                  <Image
                    src={b.image}
                    alt="blog"
                    className="h-[200px] w-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-amber-400 font-semibold text-sm">
                    {b.title}
                  </p>

                  <p className="text-gray-400 text-sm line-clamp-3">
                    {b.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs bg-green-500 px-2 py-1 rounded-full w-fit">
                    {b.rating}
                    <Star className="fill-white" size={14} />
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1 text-xs bg-fuchsia-600 px-2 py-1 rounded-full">
                      <NotebookPen size={14} /> {b.writer}
                    </div>

                    <Link href={`/blog/${b.slug}`}>
                      <button className="flex items-center gap-1 text-xs bg-purple-600 px-3 py-1 rounded-full hover:bg-fuchsia-600 transition">
                        View <ArrowRight size={14} />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
