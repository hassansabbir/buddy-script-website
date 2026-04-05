"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import loginImg from "@/assets/images/login.png";
import googleIcon from "@/assets/images/google.svg";
import logo from "@/assets/images/logo.svg";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    try {
      await login({ email, password });
      toast.success("Welcome back!");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      toast.error(message || "Invalid email or password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Left Section: Illustration */}
      <div className="hidden lg:flex flex-col items-center justify-center relative select-none animate-in fade-in slide-in-from-left-8 duration-700">
        <div className="relative z-10 w-full max-w-[500px]">
          <Image
            src={loginImg}
            alt="Login Illustration"
            className="w-full h-auto drop-shadow-2xl"
            priority
          />
        </div>
      </div>

      {/* Right Section: Form */}
      <div className="flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-[460px] bg-white dark:bg-slate-900 rounded-[32px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.4)] p-8 sm:p-12 border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-500">

          {/* Logo Header */}
          <div className="flex flex-col items-center gap-2 mb-10">
            <Image src={logo} alt="BuddyScript Logo" className="w-[180px] h-auto" />
            <div className="flex flex-col items-center text-center mt-2">
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Welcome back</p>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">Login to your account</h1>
            </div>
          </div>

          {/* Social Sign-In (UI only) */}
          <button className="w-full flex items-center justify-center gap-3 px-6 py-3.5 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all duration-300">
            <Image src={googleIcon} alt="Google" width={20} height={20} />
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Or sign-in with google</span>
          </button>

          {/* Separator */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Or</span>
            <div className="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
          </div>

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email-input" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Email</label>
              <input
                id="email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="password-input" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Password</label>
              <input
                id="password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                required
              />
            </div>

            <div className="flex items-center justify-between px-1">
              <label htmlFor="remember-me" className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center">
                  <input id="remember-me" type="checkbox" className="peer sr-only" />
                  <div className="w-5 h-5 rounded-full border-2 border-slate-200 dark:border-slate-700 peer-checked:border-blue-500 peer-checked:bg-blue-500 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-slate-700 transition-colors">Remember me</span>
              </label>
              <button type="button" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">Forgot password?</button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-500/25 transition-all duration-300 active:scale-[0.98]"
            >
              {isLoading ? "Logging in..." : "Login now"}
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-10">
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-blue-600 hover:text-blue-700 transition-colors">Create New Account</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
