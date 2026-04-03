"use client";

import React from "react";
import Image from "next/image";
import { Plus, Image as ImageIcon, Video, Calendar, Send, MoreHorizontal, Heart, MessageCircle, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { stories, posts, currentUser } from "@/data/mockData";
import { motion } from "framer-motion";

const ReactionPopover = ({ onSelect }: { onSelect: (reaction: string) => void }) => {
  const reactions = [
    { label: "Like", icon: "👍", color: "text-blue-500" },
    { label: "Love", icon: "❤️", color: "text-red-500" },
    { label: "Haha", icon: "😊", color: "text-yellow-500" }, 
    { label: "Wow", icon: "😮", color: "text-yellow-500" },
    { label: "Sad", icon: "😢", color: "text-yellow-500" },
    { label: "Angry", icon: "😡", color: "text-orange-500" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="absolute bottom-full mb-2 left-0 bg-white dark:bg-slate-800 shadow-xl rounded-full p-1.5 flex items-center gap-1 border border-slate-100 dark:border-slate-700 z-[100]"
    >
      {reactions.map((react) => (
        <motion.button
          key={react.label}
          whileHover={{ scale: 1.3 }}
          onClick={() => onSelect(react.label)}
          className="w-10 h-10 flex items-center justify-center text-2xl hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors"
          title={react.label}
        >
          {react.icon}
        </motion.button>
      ))}
    </motion.div>
  );
};

interface PostAuthor {
  name: string;
  avatar: string;
}

interface PostData {
  id: string;
  author: PostAuthor;
  time: string;
  visibility: string;
  content: string;
  image?: string;
  likes: number;
  commentsCount: number;
  shares: number;
}

const PostCard = ({ post }: { post: PostData }) => {
  const [showReactions, setShowReactions] = React.useState(false);
  const [selectedReaction, setSelectedReaction] = React.useState<string | null>(null);

  const mockComments = [
    {
      id: "c1",
      user: { name: "Radovan SkillArena", avatar: "https://i.pravatar.cc/150?u=radovan" },
      text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
      time: "21m",
      likes: 198
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-premium overflow-hidden group mb-4"
    >
      {/* Header */}
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <Image 
              src={post.author.avatar} 
              alt={post.author.name} 
              width={40} 
              height={40} 
              className="rounded-full object-cover" 
            />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600 cursor-pointer">{post.author.name}</h4>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{post.time}</span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1 uppercase tracking-wider">{post.visibility}</span>
            </div>
          </div>
        </div>
        <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="px-5 pb-2">
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          {post.content}
        </p>
        {post.image && (
          <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
            <Image 
              src={post.image} 
              alt="Post content" 
              fill 
              className="object-cover group-hover:scale-[1.01] transition-transform duration-700" 
            />
          </div>
        )}
      </div>

      {/* Reaction Summary Bar */}
      <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex -space-x-1.5 mr-2">
            <div className="w-5 h-5 rounded-full bg-blue-500 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] text-white">👍</div>
            <div className="w-5 h-5 rounded-full bg-red-500 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] text-white">❤️</div>
            <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-[10px] font-bold text-white dark:border-slate-900">
              {post.likes > 99 ? "9+" : ""}
            </div>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">{post.likes}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <button className="hover:underline">{post.commentsCount} Comment</button>
          <button className="hover:underline">{post.shares} Share</button>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-2 py-1 mx-3 mb-2 border-t border-slate-100 dark:border-slate-800 flex items-center">
        <div className="relative flex-1 group/like" onMouseEnter={() => setShowReactions(true)} onMouseLeave={() => setShowReactions(false)}>
          <button 
            onClick={() => setSelectedReaction(selectedReaction ? null : "Like")}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
              selectedReaction ? (selectedReaction === "Like" ? "text-blue-500 bg-blue-50 dark:bg-blue-900/20" : "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20") : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {selectedReaction === "Like" ? <span className="text-lg">👍</span> : 
             selectedReaction === "Haha" ? <span className="text-lg">😊</span> : 
             <Heart size={18} />}
            <span className="text-xs font-bold">{selectedReaction === "Haha" ? "Haha" : "Like"}</span>
          </button>
          {showReactions && <ReactionPopover onSelect={(r) => { setSelectedReaction(r); setShowReactions(false); }} />}
        </div>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
          <MessageCircle size={18} />
          <span className="text-xs font-bold">Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
          <Share2 size={18} />
          <span className="text-xs font-bold">Share</span>
        </button>
      </div>

      {/* Comment Section (Detailed like image) */}
      <div className="px-5 pb-5 pt-2 border-t border-slate-50 dark:border-slate-800/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative w-8 h-8 flex-shrink-0">
            <Image 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              width={32} 
              height={32} 
              className="rounded-full object-cover" 
            />
          </div>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Write a comment" 
              className="w-full bg-slate-100 dark:bg-slate-800/50 rounded-full py-2 px-4 text-xs outline-none focus:ring-1 focus:ring-blue-500/30 font-medium"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-slate-400">
               <button className="hover:text-blue-500" aria-label="Microphone"><Mic size={14} /></button>
               <button className="hover:text-blue-500" aria-label="Add picture"><ImageIcon size={14} /></button>
            </div>
          </div>
        </div>

        <button className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:underline mb-4 px-1">
          View 4 previous comments
        </button>

        {/* Individual Comments */}
        <div className="space-y-4">
          {mockComments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <div className="relative w-8 h-8 flex-shrink-0">
                <Image 
                  src={comment.user.avatar} 
                  alt={comment.user.name} 
                  width={32} 
                  height={32} 
                  className="rounded-full object-cover" 
                />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <div className="bg-slate-100 dark:bg-slate-800/80 rounded-2xl p-3 relative group">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 leading-none">{comment.user.name}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug font-medium">{comment.text}</p>
                  
                  {/* Small Reaction Badge on Comment */}
                  <div className="absolute -bottom-2 -right-1 flex items-center gap-1 bg-white dark:bg-slate-700 shadow-sm rounded-full px-1 py-0.5 border border-slate-100 dark:border-slate-600">
                    <div className="flex -space-x-1">
                      <span className="text-[10px]">👍</span>
                      <span className="text-[10px]">❤️</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-300">{comment.likes}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 dark:text-slate-400 px-3">
                  <button className="hover:underline">Like.</button>
                  <button className="hover:underline">Reply.</button>
                  <button className="hover:underline">Share.</button>
                  <span className="font-normal text-slate-400">.{comment.time}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Another Write Comment at bottom if needed */}
          <div className="flex items-center gap-3 pt-2">
            <div className="relative w-8 h-8 flex-shrink-0">
              <Image 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                width={32} 
                height={32} 
                className="rounded-full object-cover" 
              />
            </div>
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Write a comment" 
                className="w-full bg-slate-100 dark:bg-slate-800/50 rounded-full py-2 px-4 text-xs outline-none"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-slate-400">
                <button className="hover:text-blue-500" aria-label="Microphone"><Mic size={14} /></button>
                <button className="hover:text-blue-500" aria-label="Add picture"><ImageIcon size={14} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const MainFeed = () => {
  const storyRef = React.useRef<HTMLDivElement>(null);

  const scrollStories = (direction: "left" | "right") => {
    if (storyRef.current) {
      const scrollAmount = 300;
      storyRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="flex-1 max-w-[700px] w-full h-full flex flex-col gap-6 overflow-y-auto scrollbar-hide scroll-smooth pr-1">
      {/* Stories Section */}
      <div className="relative group">
        {/* Navigation Arrows */}
        <button 
          onClick={() => scrollStories("left")}
          className="absolute left-[-15px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center text-blue-600 shadow-lg z-30 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 active:scale-95"
          aria-label="Previous story"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => scrollStories("right")}
          className="absolute right-[-15px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center text-blue-600 shadow-lg z-30 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 active:scale-95"
          aria-label="Next story"
        >
          <ChevronRight size={20} />
        </button>

        <div 
          ref={storyRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2 px-1"
        >
          {/* Your Story */}
          <div className="min-w-[130px] h-[180px] relative rounded-xl overflow-hidden cursor-pointer group/story flex-shrink-0 bg-slate-200 dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-800">
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 font-bold"></div>
             <Image 
               src="https://images.unsplash.com/photo-1549492423-400259a2e574?w=400&q=80" 
               alt="My story background" 
               fill 
               className="object-cover group-hover/story:scale-110 transition-transform duration-500" 
             />
             <div className="absolute top-[120px] left-1/2 -translate-x-1/2 z-20">
               <div className="w-9 h-9 rounded-full bg-blue-600 border-4 border-white dark:border-slate-800 flex items-center justify-center text-white shadow-xl">
                 <Plus size={20} strokeWidth={3} />
               </div>
             </div>
             <div className="absolute inset-x-0 bottom-3 text-center z-20">
               <span className="text-[10px] font-bold text-white uppercase tracking-wider">Your Story</span>
             </div>
          </div>

          {/* User Stories */}
          {stories.map((story: { id: string, previewImage: string, userName: string, userAvatar: string }) => (
            <motion.div
              key={story.id}
              whileHover={{ scale: 1.02 }}
              className="min-w-[130px] h-[180px] relative rounded-xl overflow-hidden cursor-pointer group/story flex-shrink-0 shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 transition-opacity"></div>
              <Image
                src={story.previewImage}
                alt={`${story.userName}'s story`}
                fill
                className="object-cover group-hover/story:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 z-20">
                 <div className="p-[2px] rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-800 w-9 h-9 relative overflow-hidden">
                    <Image 
                      src={story.userAvatar} 
                      alt={story.userName} 
                      width={32} 
                      height={32} 
                      className="rounded-full object-cover" 
                    />
                 </div>
              </div>
              <div className="absolute inset-x-0 bottom-3 px-3 z-20">
                <span className="text-xs font-bold text-white truncate block">{story.userName}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create Post Box */}
      <div className="card-premium p-5">
        <div className="flex items-center gap-4 mb-5">
          <div className="relative w-10 h-10 flex-shrink-0">
            <Image 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              width={40} 
              height={40} 
              className="rounded-full object-cover" 
            />
          </div>
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder={`Write something... ${currentUser.name}`}
              className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-blue-500/30 transition-all outline-none"
            />
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800/50">
          <div className="flex items-center gap-1 sm:gap-4">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
              <ImageIcon size={18} className="text-emerald-500" />
              <span className="text-xs font-bold">Photo</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
              <Video size={18} className="text-red-500" />
              <span className="text-xs font-bold">Video</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
              <Calendar size={18} className="text-amber-500" />
              <span className="text-xs font-bold">Event</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
              <ListIcon size={18} className="text-blue-500" />
              <span className="text-xs font-bold">Article</span>
            </button>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-600/20 active:scale-95">
             <Send size={16} />
             Post
          </button>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4 pb-20">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
};

const Mic = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" />
  </svg>
);

const ListIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 6h16M4 12h16M4 18h7" />
  </svg>
);

export default MainFeed;
