"use client";

import React from "react";
import Image from "next/image";
import { Search, MoreVertical } from "lucide-react";
import { friendsList, suggestions } from "@/data/mockData";

const SidebarRight = () => {
  const topSuggestion = suggestions[0];

  return (
    <aside className="w-[300px] h-full flex flex-col gap-4 overflow-y-auto scrollbar-hide hidden lg:flex pr-2 scroll-smooth">
      {/* You Might Like */}
      <div className="card-premium p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-slate-800 dark:text-slate-200 font-bold">You Might Like</h3>
          <button className="text-blue-600 text-xs font-semibold hover:underline">See All</button>
        </div>
        <div className="flex flex-col items-center text-center">
          <Image
            src={topSuggestion.avatar}
            alt={topSuggestion.name}
            width={80}
            height={80}
            className="rounded-full ring-4 ring-slate-100 dark:ring-slate-800 mb-2 object-cover"
          />
          <h4 className="text-slate-800 dark:text-slate-200 font-bold">{topSuggestion.name}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">{topSuggestion.role}</p>
          <div className="flex gap-3 w-full">
            <button className="flex-1 py-2 px-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition">
              Ignore
            </button>
            <button className="flex-1 py-2 px-4 rounded-lg bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
              Follow
            </button>
          </div>
        </div>
      </div>

      {/* Your Friends */}
      <div className="card-premium p-6 flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-slate-800 dark:text-slate-200 font-bold">Your Friends</h3>
          <button className="text-blue-600 text-xs font-semibold hover:underline">See All</button>
        </div>
        <div className="relative mb-4 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-3 w-3 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Input search text"
            className="block w-full pl-8 pr-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 text-xs"
          />
        </div>
        <div className="space-y-4 overflow-y-auto scrollbar-hide">
          {friendsList.map((friend) => (
            <div key={friend.id} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Image 
                    src={friend.avatar} 
                    alt={friend.name} 
                    width={40} 
                    height={40} 
                    className="rounded-full object-cover" 
                  />
                  <span
                    className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#1e293b] ${
                      friend.isOnline ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"
                    }`}
                  ></span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-500 transition">
                    {friend.name}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    {friend.role} {!friend.isOnline && friend.lastSeen && <span className="text-slate-400">• {friend.lastSeen}</span>}
                  </p>
                </div>
              </div>
              <MoreVertical size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;
