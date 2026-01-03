"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  User, 
  Briefcase, 
  FolderKanban, 
  BookOpen, 
  Mail, 
  BarChart3,
  Settings,
  LogOut,
  X
} from "lucide-react";
import { clsx } from "clsx";

const menuItems = [
  { icon: LayoutDashboard, label: "Analytics", href: "/superadmin" },
  { icon: User, label: "Profile", href: "/superadmin/profile" },
  { icon: Briefcase, label: "Experience", href: "/superadmin/experience" },
  { icon: FolderKanban, label: "Projects", href: "/superadmin/projects" },
  { icon: BookOpen, label: "Blogs", href: "/superadmin/blogs" },
  { icon: Mail, label: "Enquiries", href: "/superadmin/enquiries" },
  { icon: Settings, label: "Settings", href: "/superadmin/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Listen for toggle events from mobile header
  useEffect(() => {
    const handleToggle = () => setIsMobileOpen(prev => !prev);
    window.addEventListener('toggleSidebar', handleToggle);
    return () => window.removeEventListener('toggleSidebar', handleToggle);
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          "fixed md:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transform transition-transform duration-300 ease-in-out",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="p-4 md:p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 hidden md:block">Super Admin Panel</p>
          </div>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/superadmin" && pathname?.startsWith(item.href));
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-2.5 md:py-3 rounded-lg transition-colors text-sm md:text-base",
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                )}
              >
                <Icon size={18} className="md:w-5 md:h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 md:py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm md:text-base"
          >
            <LogOut size={18} className="md:w-5 md:h-5" />
            <span className="text-sm font-medium">Back to Site</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

