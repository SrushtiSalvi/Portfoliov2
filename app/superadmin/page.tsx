"use client";

import { BarChart3, Eye, Search, FileText, FolderKanban, Mail, TrendingUp } from "lucide-react";

export default function Analytics() {
  // Dummy analytics data - replace with real data from API
  const analyticsData = {
    portfolioViews: 1247,
    blogViews: 892,
    projectViews: 634,
    searches: 456,
    enquiries: 23,
    totalVisits: 3252,
    growthRate: 12.5,
  };

  const stats = [
    {
      label: "Total Portfolio Views",
      value: analyticsData.portfolioViews.toLocaleString(),
      icon: Eye,
      color: "bg-blue-500",
      change: "+12%",
    },
    {
      label: "Blog Views",
      value: analyticsData.blogViews.toLocaleString(),
      icon: FileText,
      color: "bg-green-500",
      change: "+8%",
    },
    {
      label: "Project Views",
      value: analyticsData.projectViews.toLocaleString(),
      icon: FolderKanban,
      color: "bg-purple-500",
      change: "+15%",
    },
    {
      label: "Searches",
      value: analyticsData.searches.toLocaleString(),
      icon: Search,
      color: "bg-orange-500",
      change: "+5%",
    },
    {
      label: "Enquiries Received",
      value: analyticsData.enquiries.toLocaleString(),
      icon: Mail,
      color: "bg-red-500",
      change: "+3%",
    },
    {
      label: "Total Visits",
      value: analyticsData.totalVisits.toLocaleString(),
      icon: TrendingUp,
      color: "bg-indigo-500",
      change: `+${analyticsData.growthRate}%`,
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-xs md:text-sm lg:text-base text-gray-600 dark:text-gray-400">
          Overview of your portfolio performance and engagement metrics
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <div className={`${stat.color} p-2 md:p-3 rounded-lg`}>
                  <Icon className="text-white w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="text-xs md:text-sm font-medium text-green-600 dark:text-green-400">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-2">{stat.label}</h3>
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h2 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
          <div className="space-y-3 md:space-y-4">
            {[
              { action: "New enquiry received", time: "2 hours ago" },
              { action: "Blog post viewed", time: "5 hours ago" },
              { action: "Project viewed", time: "1 day ago" },
              { action: "Portfolio searched", time: "2 days ago" },
            ].map((activity, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0 gap-1 sm:gap-0">
                <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300">{activity.action}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h2 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-4">Top Performing Content</h2>
          <div className="space-y-3 md:space-y-4">
            {[
              { title: "Getting Started with Next.js 14", views: 234, type: "Blog" },
              { title: "E-Commerce Platform", views: 189, type: "Project" },
              { title: "Mastering TypeScript", views: 156, type: "Blog" },
              { title: "Task Management App", views: 142, type: "Project" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0 gap-1 sm:gap-0">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.type}</p>
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.views} views
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

