"use client";

import React from "react";
import Image from "next/image";
import { Bookmark, LayoutGrid, Users, Trophy, Settings, Save, ListIcon } from "lucide-react";
import { suggestions, eventsList } from "@/data/mockData";
import feedEvent1 from "@/assets/images/feed_event1.png";

const SidebarLeft = () => {
  const menuItems = [
    { icon: <LayoutGrid size={18} />, label: "Learning", badge: "NEW" },
    { icon: <ListIcon size={18} />, label: "Insights" },
    { icon: <Users size={18} />, label: "Find friends" },
    { icon: <Bookmark size={18} />, label: "Bookmarks" },
    { icon: <Users size={18} />, label: "Group" },
    { icon: <Trophy size={18} />, label: "Gaming", badge: "NEW" },
    { icon: <Settings size={18} />, label: "Settings" },
    { icon: <Save size={18} />, label: "Save post" },
  ];

  return (
    <aside className="w-[260px] h-full flex flex-col gap-4 overflow-y-auto scrollbar-hide scroll-smooth xl:flex pr-2 pb-6">
      {/* Explore Menu */}
      <div className="card-premium p-4">
        <h3 className="text-slate-800 dark:text-slate-200 font-bold mb-4 px-2 tracking-tight">Explore</h3>
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500 group"
            >
              <div className="flex items-center gap-3">
                <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-1.5 py-0.5 rounded-lg uppercase">
                  {item.badge}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Suggested People */}
      <div className="card-premium p-4">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-slate-800 dark:text-slate-200 font-bold tracking-tight">Suggested People</h3>
          <button className="text-blue-600 text-xs font-bold hover:underline">See All</button>
        </div>
        <div className="space-y-4">
          {suggestions.map((person) => (
            <div key={person.id} className="flex items-center justify-between gap-3 group">
              <div className="flex items-center gap-3">
                <Image 
                  src={person.avatar} 
                  alt={person.name} 
                  width={40} 
                  height={40} 
                  className="rounded-full object-cover ring-2 ring-slate-50 dark:ring-slate-800" 
                />
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{person.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{person.role}</p>
                </div>
              </div>
              <button className="text-blue-600 text-[10px] font-bold px-3 py-1.5 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Events</h3>
          <button className="text-blue-600 text-sm font-medium hover:underline">See all</button>
        </div>
        
        {eventsList.map((event) => (
          <div key={event.id} className="card-premium overflow-hidden group">
            {/* Event Image */}
            <div className="relative h-44 w-full overflow-hidden">
              <Image 
                src={feedEvent1} 
                alt={event.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
            </div>

            {/* Event Content */}
            <div className="p-4 pt-5">
              <div className="flex gap-4">
                {/* Date Badge */}
                <div className="flex flex-col items-center justify-center min-w-[54px] h-[54px] bg-[#00c98d] text-white rounded-lg shadow-lg shadow-emerald-500/20">
                  <span className="text-xl font-bold leading-none">{event.day}</span>
                  <span className="text-[10px] font-bold uppercase leading-none mt-1">{event.month}</span>
                </div>

                {/* Title */}
                <h4 className="text-[15px] font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  {event.title}
                </h4>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                  {event.location}
                </span>
                <button className="text-blue-600 text-[13px] font-bold px-5 py-1.5 border border-blue-500 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300">
                  Going
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SidebarLeft;
