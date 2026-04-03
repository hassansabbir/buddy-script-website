"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import SidebarLeft from "@/components/layout/SidebarLeft";
import SidebarRight from "@/components/layout/SidebarRight";
import MainFeed from "@/components/layout/MainFeed";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-slate-100 dark:bg-[#0f172a] overflow-hidden">
      <Navbar />
      
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-4 py-4 flex gap-4 justify-center items-start overflow-hidden">
        {/* Left Sidebar */}
        <SidebarLeft />
        
        {/* Main Content Feed */}
        <MainFeed />
        
        {/* Right Sidebar */}
        <SidebarRight />
      </div>

      {/* Floating Theme Toggle */}
      <ThemeToggle />

      {/* Mobile Drawer Placeholder / Simple Mobile Navigation can be added here */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
         {/* Could add a FAB for mobile menu */}
      </div>
    </div>
  );
}
