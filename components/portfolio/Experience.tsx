"use client";

interface ExperienceItem {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description: string[];
  skills?: string[];
}

interface ExperienceProps {
  experiences?: ExperienceItem[];
}

const defaultExperiences: ExperienceItem[] = [
  {
    title: "Frontend Engineer",
    company: "Company Name",
    location: "Location",
    startDate: "2023",
    endDate: "Present",
    description: [
      "Developed and maintained responsive web applications using React and Next.js",
      "Collaborated with cross-functional teams to deliver high-quality products",
      "Implemented modern UI/UX designs with attention to detail"
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Software Engineer",
    company: "Previous Company",
    location: "Location",
    startDate: "2021",
    endDate: "2023",
    description: [
      "Built scalable web applications",
      "Optimized application performance",
      "Mentored junior developers"
    ],
    skills: ["JavaScript", "React", "Node.js"]
  }
];

export default function Experience({ experiences = defaultExperiences }: ExperienceProps) {
  return (
    <section id="experience" className="w-full py-8 md:py-10 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto px-6 md:px-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 md:mb-12">
          Experience
        </h2>
        
        <div className="space-y-6 md:space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="border-l-2 border-gray-200 dark:border-gray-800 pl-4 md:pl-6 lg:pl-8 relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[7px] md:-left-[9px] top-0 w-3 h-3 md:w-4 md:h-4 bg-blue-500 rounded-full border-2 border-white dark:border-black"></div>
              
              <div className="pb-4 md:pb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-1 md:gap-0">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
                      {exp.company}
                      {exp.location && <span className="text-gray-500 dark:text-gray-400"> • {exp.location}</span>}
                    </p>
                  </div>
                  <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                    {exp.startDate} - {exp.endDate || "Present"}
                  </div>
                </div>
                
                <ul className="mt-3 md:mt-4 space-y-1.5 md:space-y-2">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="text-gray-600 dark:text-gray-400 text-sm md:text-base flex items-start">
                      <span className="mr-2 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                
                {exp.skills && exp.skills.length > 0 && (
                  <div className="mt-3 md:mt-4 flex flex-wrap gap-1.5 md:gap-2">
                    {exp.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 md:px-3 py-0.5 md:py-1 text-xs md:text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

