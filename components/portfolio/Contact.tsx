"use client";

import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-8 md:py-10 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto px-6 md:px-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 md:mb-12">
          Get in Touch
        </h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-6 md:mb-8">
          Have a question or want to work together? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm md:text-base"
          >
            <Mail size={18} className="md:w-5 md:h-5" />
            Send a Message
            <ArrowRight size={18} className="md:w-5 md:h-5" />
          </Link>
          
          <a
            href="mailto:your@email.com"
            className="flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors text-sm md:text-base"
          >
            <Mail size={18} className="md:w-5 md:h-5" />
            Email Directly
          </a>
        </div>
      </div>
    </section>
  );
}

