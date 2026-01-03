"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  excerpt: string;
  slug: string;
  coverImage?: string;
  publishedAt: string;
  category?: string;
}

const dummyBlogs: Blog[] = [
  {
    _id: "1",
    title: "Getting Started with Next.js 14",
    excerpt: "Learn the fundamentals of Next.js 14 and how to build modern web applications with server components and the App Router.",
    slug: "getting-started-nextjs-14",
    coverImage: "/assets/profile.jpeg",
    publishedAt: "2024-01-15",
    category: "Web Development"
  },
  {
    _id: "2",
    title: "Mastering TypeScript for React",
    excerpt: "A comprehensive guide to using TypeScript effectively in React applications, covering types, interfaces, and best practices.",
    slug: "mastering-typescript-react",
    coverImage: "/assets/profile.jpeg",
    publishedAt: "2024-01-10",
    category: "Programming"
  },
  {
    _id: "3",
    title: "Building Responsive UIs with Tailwind CSS",
    excerpt: "Discover how to create beautiful, responsive user interfaces using Tailwind CSS utility classes and modern design patterns.",
    slug: "responsive-uis-tailwind",
    coverImage: "/assets/profile.jpeg",
    publishedAt: "2024-01-05",
    category: "Design"
  },
  {
    _id: "4",
    title: "State Management in React",
    excerpt: "Exploring different state management solutions in React, from useState to Context API and external libraries like Zustand.",
    slug: "state-management-react",
    coverImage: "/assets/profile.jpeg",
    publishedAt: "2023-12-28",
    category: "Web Development"
  },
  {
    _id: "5",
    title: "Optimizing Performance in Next.js",
    excerpt: "Tips and techniques for improving performance in Next.js applications, including code splitting, image optimization, and caching strategies.",
    slug: "optimizing-performance-nextjs",
    coverImage: "/assets/profile.jpeg",
    publishedAt: "2023-12-20",
    category: "Performance"
  },
  {
    _id: "6",
    title: "Modern JavaScript Features You Should Know",
    excerpt: "A deep dive into modern JavaScript features including async/await, destructuring, spread operators, and more.",
    slug: "modern-javascript-features",
    coverImage: "/assets/profile.jpeg",
    publishedAt: "2023-12-15",
    category: "Programming"
  }
];

export default function Blogs() {
  const displayedBlogs = dummyBlogs.slice(0, 6);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <section id="blogs" className="w-full py-8 md:py-10 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto px-6 md:px-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 md:mb-12">
          Blogs
        </h2>
        
        {/* Horizontal Scrollable Container */}
        <div className="overflow-x-auto pb-4 -mx-6 md:-mx-6 px-6 md:px-6 scrollbar-hide">
          <div className="flex gap-6 md:gap-6 min-w-max">
            {displayedBlogs.map((blog) => (
              <div
                key={blog._id}
                className="flex-shrink-0 w-72 md:w-80 bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow"
              >
                {blog.coverImage && (
                  <div className="relative w-full h-40 md:h-48 bg-gray-200 dark:bg-gray-800">
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-4 md:p-6">
                  {blog.category && (
                    <span className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded mb-2">
                      {blog.category}
                    </span>
                  )}
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm mb-3 md:mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                    <Calendar size={14} className="md:w-4 md:h-4" />
                    <span>{formatDate(blog.publishedAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Read More Button */}
        <div className="text-center mt-4 md:mt-6">
          <Link
            href="/blog"
            className="inline-block text-xs md:text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 underline-none transition-colors"
          >
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}

