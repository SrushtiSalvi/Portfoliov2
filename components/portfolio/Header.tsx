"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Home, FolderKanban, BookOpen, Briefcase, Mail } from "lucide-react";
import { useTheme } from "next-themes";
import { clsx } from "clsx";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: FolderKanban, label: "Projects", href: "/projects" },
  { icon: BookOpen, label: "Blogs", href: "/blog" },
  { icon: Briefcase, label: "Experience", href: "/#experience" },
  { icon: Mail, label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close drawer when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[9990] md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-[9999] w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transform transition-transform duration-300 ease-in-out md:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)}>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Srushti.dev</h2>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || 
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                )}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <header className="w-full bg-white dark:bg-black sticky top-0 z-[9999]">
        <div className="max-w-5xl mx-auto flex items-center justify-between py-3 md:py-4 px-4 md:px-6">
          
          {/* Logo */}
          <Link href="/" className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
            Srushti.dev
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            <Link href="#projects" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-blue-500">Projects</Link>
            <Link href="#blogs" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-blue-500">Blogs</Link>
            <Link href="#experience" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-blue-500">Experience</Link>
            <Link href="#contact" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-blue-500">Contact</Link>
          </nav>

          {/* Right side: Theme Toggle and Mobile Menu */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
              className="p-1.5 md:p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition"
            >
              {mounted && (resolvedTheme === "light" ? <Moon size={18} className="md:w-5 md:h-5" /> : <Sun size={18} className="md:w-5 md:h-5" />)}
            </button>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setOpen(!open)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
