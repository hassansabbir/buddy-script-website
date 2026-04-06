'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/layout/Navbar';
import SidebarLeft from '@/components/layout/SidebarLeft';
import SidebarRight from '@/components/layout/SidebarRight';
import { getMe, updateProfile } from '@/services/userService';
import { useAuth } from '@/context/AuthContext';
import { Camera, MapPin, User, AtSign, Save, Edit2, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user: authUser, isLoading: authLoading, updateUser } = useAuth();
  const router = useRouter();
  
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    nickname: '',
    address: '',
    profileImage: '',
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!authLoading && !authUser) {
      router.push('/login');
      return;
    }
    if (authUser) {
      fetchUserData();
    }
  }, [authLoading, authUser, router]);

  const fetchUserData = async () => {
    try {
      const data = await getMe();
      setUser(data);
      setFormData({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        nickname: data.nickname || '',
        address: data.address || '',
        profileImage: data.profileImage || '',
      });
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updatedUser = await updateProfile(formData);
      setUser(updatedUser);
      updateUser(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleImageClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // For now, we'll just set it as a placeholder or implement Cloudinary upload logic here
      // Reusing the logic from MainFeed story upload if possible
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, profileImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      
      <main className="mx-auto flex max-w-7xl gap-6 px-4 pt-20">
        <SidebarLeft />
        
        <div className="flex-1 pb-10">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-900">
            {/* Header / Cover Area */}
            <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
            
            <div className="relative px-8 pb-8">
              {/* Profile Image */}
              <div className="relative -mt-20 mb-6 inline-block">
                <div 
                  className={`h-40 w-40 overflow-hidden rounded-3xl border-4 border-white bg-slate-200 shadow-xl dark:border-slate-900 ${isEditing ? 'cursor-pointer hover:opacity-90' : ''}`}
                  onClick={handleImageClick}
                >
                  {formData.profileImage ? (
                    <img src={formData.profileImage} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <User className="h-20 w-20 text-slate-400" />
                    </div>
                  )}
                </div>
                {isEditing && (
                  <div className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
                    <Camera size={20} />
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*"
                />
              </div>

              {/* Profile Info Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold">
                    {user?.firstName} {user?.lastName}
                  </h1>
                  <p className="mt-1 flex items-center gap-1.1 text-slate-500 dark:text-slate-400">
                    <AtSign size={16} /> {user?.nickname || 'No nickname set'}
                  </p>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 rounded-xl bg-slate-100 px-6 py-2.5 font-medium transition-all hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
                >
                  {isEditing ? 'Cancel' : <><Edit2 size={18} /> Edit Profile</>}
                </button>
              </div>

              {/* Profile Details Form */}
              <div className="mt-10">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold border-b pb-2 dark:border-slate-800">Basic Information</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-500">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:bg-white disabled:opacity-75 dark:border-slate-800 dark:bg-slate-900/50 dark:focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-500">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:bg-white disabled:opacity-75 dark:border-slate-800 dark:bg-slate-900/50 dark:focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-500">Nickname</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">@</span>
                          <input
                            type="text"
                            name="nickname"
                            value={formData.nickname}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 outline-none transition-all focus:border-blue-500 focus:bg-white disabled:opacity-75 dark:border-slate-800 dark:bg-slate-900/50 dark:focus:border-blue-500"
                            placeholder="username"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold border-b pb-2 dark:border-slate-800">Contact & Address</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-500">Email Address</label>
                        <input
                          type="email"
                          value={user?.email}
                          disabled
                          className="w-full rounded-xl border border-slate-200 bg-slate-200/50 px-4 py-3 text-slate-500 dark:border-slate-800 dark:bg-slate-800/20"
                        />
                        <p className="mt-1 text-xs text-slate-400 italic">Email cannot be changed contact support.</p>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-500">Address / Location</label>
                        <div className="relative">
                          <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3 outline-none transition-all focus:border-blue-500 focus:bg-white disabled:opacity-75 dark:border-slate-800 dark:bg-slate-900/50 dark:focus:border-blue-500"
                            placeholder="City, Country"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="md:col-span-2 flex justify-end pt-6">
                      <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-10 py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-blue-700 disabled:opacity-75"
                      >
                        {saving ? <Loader2 className="animate-spin" /> : <><Save size={20} /> Save Changes</>}
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
        
        <SidebarRight />
      </main>
    </div>
  );
}
