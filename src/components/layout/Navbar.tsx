"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, Home, Users, Bell, MessageCircle, ChevronDown, Settings, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import logo from "@/assets/images/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayName = user ? `${user.firstName} ${user.lastName}` : "Guest";
  const avatarSrc = user?.profileImage || `https://i.pravatar.cc/150?u=${user?._id || "guest"}`;

  const menuItems = [
    { icon: <Settings size={20} className="text-blue-600" />, label: "Settings", href: "#", action: undefined },
    { icon: <HelpCircle size={20} className="text-blue-600" />, label: "Help & Support", href: "#", action: undefined },
    { icon: <LogOut size={20} className="text-red-500" />, label: "Log Out", href: "#", action: logout },
  ];

  return (
    <div className="sticky bg-white dark:bg-slate-900 top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 transition-colors">
      <nav className="flex items-center max-w-[1350px] mx-auto px-4 sm:px-8 h-16">
        {/* Left: Logo */}
        <div className="flex-1 flex items-center">
          <Link href="/">
            <Image src={logo} alt="Logo" width={150} height={150} className="cursor-pointer" />
          </Link>
        </div>

        {/* Center: Search */}
        <div className="flex-[2] flex justify-center px-4">
          <div className="w-full max-w-md relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search BuddyScript..."
              className="block w-full pl-10 pr-3 py-2 border border-transparent bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white dark:focus:bg-slate-900 transition-all duration-300 sm:text-sm"
            />
          </div>
        </div>

        {/* Right: Icons & Profile */}
        <div className="flex-1 flex items-center justify-end gap-1 sm:gap-4">
          <div className="flex items-center gap-1 sm:gap-2 mr-2">
            <button className="nav-icon-active" aria-label="Home">
              <Home size={22} />
            </button>
            <button className="nav-icon" aria-label="Friends">
              <Users size={22} />
            </button>
            <button className="nav-icon group" aria-label="Notifications">
              <div className="relative">
                <Bell size={22} />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                  8
                </span>
              </div>
            </button>
            <button className="nav-icon group" aria-label="Messages">
              <div className="relative">
                <MessageCircle size={22} />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                  7
                </span>
              </div>
            </button>
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsDropdownOpen(!isDropdownOpen);
                }
              }}
              role="button"
              tabIndex={0}
              className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-lg"
              aria-label="User Profile Menu"
              aria-expanded={isDropdownOpen}
            >
              <Image
                src={avatarSrc}
                alt={displayName}
                width={32}
                height={32}
                className="rounded-full ring-2 ring-slate-100 dark:ring-slate-800 object-cover"
              />
              <div className="hidden lg:block text-sm">
                <p className="font-bold text-slate-800 dark:text-slate-200 leading-none whitespace-nowrap">{displayName}</p>
              </div>
              <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
            </div>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-4 w-72 bg-white dark:bg-slate-900 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-800 py-4 z-[100] animate-in fade-in zoom-in-95 duration-200">
                {/* Dropdown Header */}
                <div className="px-5 pb-4 flex items-center gap-3">
                  <Image
                    src={avatarSrc}
                    alt={displayName}
                    width={48}
                    height={48}
                    className="rounded-full border-2 border-blue-500/10 object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-none mb-1 whitespace-nowrap truncate max-w-[180px]">
                      {displayName}
                    </h4>
                    {user?.email && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[160px]">{user.email}</p>
                    )}
                    <Link 
                      href="/profile" 
                      onClick={() => setIsDropdownOpen(false)}
                      className="text-xs font-semibold text-blue-600 hover:underline mt-1 block"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>

                <div className="px-2 pt-2">
                  {menuItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setIsDropdownOpen(false);
                        if (item.action) item.action();
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                          {item.icon}
                        </div>
                        <span className={`text-sm font-bold ${item.label === "Log Out" ? "text-red-500" : "text-slate-700 dark:text-slate-300"}`}>
                          {item.label}
                        </span>
                      </div>
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
