"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import registerImg from "@/assets/images/registration.png";
import googleIcon from "@/assets/images/google.svg";
import logo from "@/assets/images/logo.svg";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (!agreed) {
      toast.error("You must agree to the terms & conditions.");
      return;
    }
    setIsLoading(true);
    try {
      await register({ firstName, lastName, email, password });
      toast.success("Account created! Please log in.");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      toast.error(message || "Registration failed. Please try again.");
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
            src={registerImg}
            alt="Registration Illustration"
            className="w-full h-auto drop-shadow-2xl"
            priority
          />
        </div>
      </div>

      {/* Right Section: Form */}
      <div className="flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-[460px] bg-white dark:bg-slate-900 rounded-[32px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.4)] p-8 sm:p-12 border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-500">

          {/* Logo Header */}
          <div className="flex flex-col items-center gap-2 mb-8">
            <Image src={logo} alt="BuddyScript Logo" className="w-[180px] h-auto" />
            <div className="flex flex-col items-center text-center mt-2">
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Get Started Now</p>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">Create your account</h1>
            </div>
          </div>

          {/* Social Sign-Up (UI only) */}
          <button className="w-full flex items-center justify-center gap-3 px-6 py-3.5 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all duration-300">
            <Image src={googleIcon} alt="Google" width={20} height={20} />
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Register with google</span>
          </button>

          {/* Separator */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Or</span>
            <div className="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
          </div>

          {/* Registration Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-first-name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 ml-1">First Name</label>
                <input
                  id="reg-first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                  required
                />
              </div>
              <div>
                <label htmlFor="reg-last-name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 ml-1">Last Name</label>
                <input
                  id="reg-last-name"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 ml-1">Email</label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="reg-repeat-password" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 ml-1">Repeat Password</label>
              <input
                id="reg-repeat-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat your password"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl text-sm font-medium focus:outline-none transition-all duration-300"
                required
              />
            </div>

            <div className="flex items-center px-1">
              <label htmlFor="terms-agree" className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center">
                  <input
                    id="terms-agree"
                    type="checkbox"
                    className="peer sr-only"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-slate-200 dark:border-slate-700 peer-checked:border-blue-500 peer-checked:bg-blue-500 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-slate-700 transition-colors">I agree to terms &amp; conditions</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-500/25 transition-all duration-300 active:scale-[0.98]"
            >
              {isLoading ? "Creating account..." : "Register now"}
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-8">
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 transition-colors">Login here</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
