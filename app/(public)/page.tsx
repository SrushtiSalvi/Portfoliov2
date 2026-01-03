import Image from "next/image";
import Experience from "@/components/portfolio/Experience";
import Projects from "@/components/portfolio/Projects";
import Blogs from "@/components/portfolio/Blogs";
import Contact from "@/components/portfolio/Contact";

export default function Home() {
  return (
    <div className="font-sans dark:bg-black">
      {/* Introduction Section */}
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4 py-8 md:py-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-x-10 items-center max-w-5xl mx-auto w-full"> 
          <div className="flex justify-center md:justify-start md:col-span-4">
            <Image 
              width={400} 
              height={400} 
              src="/assets/profile.jpeg" 
              alt="Profile" 
              className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-full" 
            />
          </div>
          <div className="text-center md:text-left md:col-span-6 md:col-start-7 flex flex-col gap-3 md:gap-y-4">
            <h1 className="text-base md:text-lg font-bold text-gray-900 dark:text-white">Hi, I'm Srushti</h1>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Frontend Engineer</h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">I am a software engineer with a passion for building web applications. I am a quick learner and I am always looking to improve my skills.</p>
          </div>
        </div>
      </div>
      
      {/* Experience Section */}
      <Experience />
      
      {/* Projects Section */}
      <Projects />
      
      {/* Blogs Section */}
      <Blogs />
      
      {/* Contact Section */}
      <Contact />
    </div>
  );
}
