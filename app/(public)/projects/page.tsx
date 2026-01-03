"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";

interface Project {
  _id: string;
  title: string;
  description: string;
  slug: string;
  url?: string;
  repo?: string;
  skills?: string[];
  coverImage?: string;
}

const dummyProjects: Project[] = [
  {
    _id: "1",
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform built with Next.js and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.",
    slug: "ecommerce-platform",
    url: "https://example.com",
    repo: "https://github.com/example/ecommerce",
    skills: ["Next.js", "React", "MongoDB", "TypeScript", "Tailwind CSS"],
    coverImage: "/assets/profile.jpeg"
  },
  {
    _id: "2",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates. Built using React, Node.js, and Socket.io for seamless team collaboration.",
    slug: "task-management-app",
    url: "https://example.com",
    repo: "https://github.com/example/taskapp",
    skills: ["React", "Node.js", "Socket.io", "Express"],
    coverImage: "/assets/profile.jpeg"
  },
  {
    _id: "3",
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard that displays current weather conditions and forecasts. Integrates with multiple weather APIs and provides location-based updates.",
    slug: "weather-dashboard",
    url: "https://example.com",
    repo: "https://github.com/example/weather",
    skills: ["React", "API Integration", "Chart.js", "CSS"],
    coverImage: "/assets/profile.jpeg"
  },
  {
    _id: "4",
    title: "Social Media Analytics",
    description: "An analytics dashboard for social media metrics. Provides insights into engagement, reach, and audience demographics with interactive charts and graphs.",
    slug: "social-media-analytics",
    url: "https://example.com",
    skills: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
    coverImage: "/assets/profile.jpeg"
  },
  {
    _id: "5",
    title: "Portfolio Website",
    description: "A responsive portfolio website showcasing projects and skills. Built with modern web technologies and optimized for performance and SEO.",
    slug: "portfolio-website",
    url: "https://example.com",
    repo: "https://github.com/example/portfolio",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    coverImage: "/assets/profile.jpeg"
  },
  {
    _id: "6",
    title: "Recipe Finder App",
    description: "A mobile-first recipe finder application that helps users discover recipes based on available ingredients. Features include search, filtering, and favorite recipes.",
    slug: "recipe-finder-app",
    url: "https://example.com",
    skills: ["React Native", "Firebase", "API Integration"],
    coverImage: "/assets/profile.jpeg"
  }
];

export default function AllProjects() {
  const projects = dummyProjects;

  return (
    <div className="min-h-screen bg-white dark:bg-black py-8 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 md:mb-8"
        >
          <ArrowLeft size={18} className="md:w-5 md:h-5" />
          Back to Home
        </Link>
        
        <h1 className="text-lg font-bold text-gray-900 dark:text-white mb-8 md:mb-12">
          All Projects
        </h1>
        
        {projects.length === 0 ? (
          <div className="text-center text-sm md:text-base text-gray-500 dark:text-gray-400">
            No projects available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow"
              >
                {project.coverImage && (
                  <div className="relative w-full h-40 md:h-48 bg-gray-200 dark:bg-gray-800">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm mb-3 md:mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  {project.skills && project.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                      {project.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 md:py-1 text-xs bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex gap-2 md:gap-3">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs md:text-sm text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <ExternalLink size={14} className="md:w-4 md:h-4" />
                        Live
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs md:text-sm text-gray-600 dark:text-gray-400 hover:underline"
                      >
                        <Github size={14} className="md:w-4 md:h-4" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

