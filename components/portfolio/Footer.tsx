export default function Footer() {
    return (
      <footer className="w-full bottom-0 bg-white dark:bg-black z-[9999]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-5">
          
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            {/* Social Icons */}
            <div className="flex space-x-4 md:space-x-5 dark:text-white text-xs md:text-sm">
              <a
                href="https://github.com/"
                target="_blank"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:your@email.com"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors"
              >
                Email
              </a>
            </div>
          </div>
  
          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-gray-800 my-4 md:my-6"></div>
  
          {/* Bottom Section */}
          <p className="text-center text-gray-500 dark:text-gray-400 text-xs md:text-sm">
            © {new Date().getFullYear()} Srushti.dev — All Rights Reserved.
          </p>
        </div>
      </footer>
    );
  }
  