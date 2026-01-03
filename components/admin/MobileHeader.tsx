"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

export default function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    // Trigger sidebar open via event
    window.dispatchEvent(new CustomEvent('toggleSidebar'));
  };

  return (
    <header className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <h1 className="text-lg font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
      >
        <Menu size={24} />
      </button>
    </header>
  );
}

