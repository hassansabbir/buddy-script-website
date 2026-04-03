"use client";

import React from "react";
import Image from "next/image";
import shape1 from "@/assets/images/shape1.png";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-6 overflow-hidden relative">
      {/* Background Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] opacity-20 pointer-events-none select-none">
        <Image src={shape1} alt="" className="w-full h-full object-contain" />
      </div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] opacity-20 pointer-events-none select-none rotate-180">
        <Image src={shape1} alt="" className="w-full h-full object-contain" />
      </div>

      <div className="w-full max-w-[1240px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 transition-all duration-500">
        {children}
      </div>
    </div>
  );
}
