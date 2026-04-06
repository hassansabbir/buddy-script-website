"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Plus, Image as ImageIcon, Video, Calendar, Send, MoreHorizontal, Heart, MessageCircle, Share2, ChevronLeft, ChevronRight, Loader2, HeartCrack, HeartIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { ApiPost, getPublicPosts, createPost, togglePostLike } from "@/services/postService";
import { getStories, createStory, ApiStory } from "@/services/storyService";
import { 
  getCommentsByPostId, 
  createComment, 
  toggleCommentLike, 
  getRepliesByCommentId, 
  createReply, 
  toggleReplyLike,
  ApiComment,
  ApiReply
} from "@/services/commentService";
import toast from "react-hot-toast";
import { formatDistanceToNow } from "date-fns";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getAuthorName(author: ApiPost["author"]) {
  return `${author.firstName} ${author.lastName}`;
}

function getAuthorAvatar(author: { profileImage?: string; _id: string }) {
  return author.profileImage || `https://i.pravatar.cc/150?u=${author._id}`;
}

function formatTime(iso: string) {
  try {
    return formatDistanceToNow(new Date(iso), { addSuffix: true });
  } catch {
    return "just now";
  }
}

// ─── PostCard ─────────────────────────────────────────────────────────────────

// ─── Comment & Reply Components ───────────────────────────────────────────────

const ReplyItem = ({ 
  reply, 
  currentUserId, 
  onLike 
}: { 
  reply: ApiReply; 
  currentUserId: string | null; 
  onLike: (id: string) => void;
}) => {
  const isLiked = currentUserId ? reply.likes.includes(currentUserId) : false;
  return (
    <div className="flex gap-2 mt-2 pl-4 border-l-2 border-slate-100 dark:border-slate-800">
      <Image src={getAuthorAvatar(reply.userId)} alt="avatar" width={24} height={24} className="rounded-full h-6 w-6" />
      <div className="flex-1">
        <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl px-3 py-1.5 inline-block">
          <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
            {reply.userId.firstName} {reply.userId.lastName}
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">{reply.content}</p>
        </div>
        <div className="flex items-center gap-3 mt-0.5 ml-2">
          <button 
            onClick={() => onLike(reply._id)}
            className={`text-[10px] font-bold ${isLiked ? 'text-red-500' : 'text-slate-500 hover:text-blue-600'}`}
          >
            {isLiked ? 'Liked' : 'Like'} ({reply.likes.length})
          </button>
          <span className="text-[10px] text-slate-400">{formatTime(reply.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

const CommentItem = ({ 
  comment, 
  currentUserId, 
  onLike,
  onReplyAdded
}: { 
  comment: ApiComment; 
  currentUserId: string | null; 
  onLike: (id: string) => void;
  onReplyAdded: () => void;
}) => {
  const [replies, setReplies] = useState<ApiReply[]>([]);
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [loadingReplies, setLoadingReplies] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReplies = async () => {
    setLoadingReplies(true);
    try {
      const data = await getRepliesByCommentId(comment._id);
      setReplies(data);
    } catch {
      toast.error("Failed to load replies.");
    } finally {
      setLoadingReplies(false);
    }
  };

  useEffect(() => {
    fetchReplies();
  }, [comment._id]);

  const handleReplySubmit = async () => {
    if (!currentUserId) return toast.error("Please login!");
    if (!replyContent.trim()) return;
    setIsSubmitting(true);
    try {
      const newReply = await createReply(comment._id, replyContent);
      setReplies((prev) => [...prev, newReply]);
      setReplyContent("");
      setShowReplyInput(false);
      onReplyAdded();
    } catch {
      toast.error("Failed to post reply.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReplyLike = async (replyId: string) => {
    if (!currentUserId) return toast.error("Please login!");
    try {
      const updated = await toggleReplyLike(replyId);
      setReplies((prev) => prev.map(r => r._id === updated._id ? updated : r));
    } catch {
      toast.error("Failed to like reply.");
    }
  };

  const isLiked = currentUserId ? comment.likes.includes(currentUserId) : false;

  return (
    <div className="flex gap-3 mb-4">
      <div className="flex-shrink-0">
        <Image src={getAuthorAvatar(comment.userId)} alt="avatar" width={32} height={32} className="rounded-full h-8 w-8 object-cover" />
      </div>
      <div className="flex-1">
        <div className="bg-slate-100 dark:bg-slate-800/60 rounded-2xl px-4 py-2 inline-block max-w-full">
          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {comment.userId.firstName} {comment.userId.lastName}
          </p>
          <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5 line-clamp-3">{comment.content}</p>
        </div>
        
        <div className="flex items-center gap-4 mt-1 ml-2">
          <button 
            onClick={() => onLike(comment._id)}
            className={`text-[11px] font-bold ${isLiked ? 'text-red-500' : 'text-slate-500 hover:text-blue-600'}`}
          >
            {isLiked ? 'Liked' : 'Like'} ({comment.likes.length})
          </button>
          <button 
            onClick={() => setShowReplyInput(!showReplyInput)}
            className="text-[11px] font-bold text-slate-500 hover:text-blue-600"
          >
            Reply
          </button>
          <span className="text-[11px] text-slate-400">{formatTime(comment.createdAt)}</span>
        </div>

        {/* Replies List */}
        {replies.length > 0 && (
          <div className="mt-2 space-y-2">
            {replies.map(reply => (
              <ReplyItem key={reply._id} reply={reply} currentUserId={currentUserId} onLike={handleReplyLike} />
            ))}
          </div>
        )}

        {/* Reply Input */}
        {showReplyInput && (
          <div className="mt-3 flex gap-2 pl-4 border-l-2 border-blue-500/20">
            <input
              type="text"
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write a reply..."
              className="flex-1 bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-500/30"
              onKeyDown={(e) => e.key === "Enter" && handleReplySubmit()}
            />
            <button 
              onClick={handleReplySubmit}
              disabled={isSubmitting}
              className="text-blue-600 hover:text-blue-700 disabled:opacity-50"
            >
              <Send size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── PostCard ─────────────────────────────────────────────────────────────────

const PostCard = ({
  post,
  currentUserId,
  onLikeToggle,
  onCommentAdded,
}: {
  post: ApiPost;
  currentUserId: string | null;
  onLikeToggle: (postId: string) => void;
  onCommentAdded: (postId: string) => void;
}) => {
  const isLiked = currentUserId ? post.likes.includes(currentUserId) : false;
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<ApiComment[]>([]);
  const [commentContent, setCommentContent] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = async () => {
    setLoadingComments(true);
    try {
      const data = await getCommentsByPostId(post._id);
      setComments(data);
    } catch {
      toast.error("Failed to load comments.");
    } finally {
      setLoadingComments(false);
    }
  };

  const handleCommentSubmit = async () => {
    if (!currentUserId) return toast.error("Please login to comment!");
    if (!commentContent.trim()) return;
    setIsSubmitting(true);
    try {
      const newComment = await createComment(post._id, commentContent);
      setComments((prev) => [newComment, ...prev]);
      setCommentContent("");
      onCommentAdded(post._id);
    } catch {
      toast.error("Failed to post comment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentLike = async (commentId: string) => {
    if (!currentUserId) return toast.error("Please login!");
    try {
      const updated = await toggleCommentLike(commentId);
      setComments((prev) => prev.map(c => c._id === updated._id ? updated : c));
    } catch {
      toast.error("Failed to like comment.");
    }
  };

  useEffect(() => {
    if (showComments) fetchComments();
  }, [showComments, post._id]);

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
              src={getAuthorAvatar(post.author)}
              alt={getAuthorName(post.author)}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600 cursor-pointer">
              {getAuthorName(post.author)}
            </h4>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                {formatTime(post.createdAt)}
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                  {post.visibility}
                </span>
              </div>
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
        {post.media && (
          <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
            <Image
              src={post.media}
              alt="Post media"
              fill
              className="object-cover group-hover:scale-[1.01] transition-transform duration-700"
            />
          </div>
        )}
      </div>

      {/* Reaction Summary Bar */}
      <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-1 cursor-default group/likes" title="See who liked">
          <div className="flex -space-x-1 mr-1">
             <div className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] text-white ring-1 ring-white dark:ring-slate-900">
              <HeartIcon size={20} color="red"/>
             </div>
          </div>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{post.likes.length} Likes</span>
        </div>
        <button
          onClick={() => setShowComments((v) => !v)}
          className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:underline"
        >
          {post.commentCount > 0 ? `${post.commentCount} Comments` : "Comment"}
        </button>
      </div>

      {/* Action Bar */}
      <div className="px-2 py-1 mx-3 mb-2 border-t border-slate-100 dark:border-slate-800 flex items-center">
        <button
          onClick={() => onLikeToggle(post._id)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
            isLiked
              ? "text-red-500 bg-red-50 dark:bg-red-900/20"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Heart size={18} className={isLiked ? "fill-current" : ""} />
          <span className="text-xs font-bold">{isLiked ? "Liked" : "Like"}</span>
        </button>
        <button
          onClick={() => setShowComments((v) => !v)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
            showComments ? "text-blue-600 bg-blue-50 dark:bg-blue-900/20" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <MessageCircle size={18} />
          <span className="text-xs font-bold">Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
          <Share2 size={18} />
          <span className="text-xs font-bold">Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-5 pb-4 pt-2 border-t border-slate-50 dark:border-slate-800/50 animate-in slide-in-from-top-2 duration-300">
          {/* List */}
          <div className="mt-4 space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
            {loadingComments ? (
              <div className="flex justify-center py-4"><Loader2 size={24} className="animate-spin text-slate-300"/></div>
            ) : comments.length === 0 ? (
              <p className="text-center text-[11px] text-slate-400 py-4 italic">No comments yet. Start the conversation!</p>
            ) : (
              comments.map(comment => (
                <CommentItem 
                  key={comment._id} 
                  comment={comment} 
                  currentUserId={currentUserId} 
                  onLike={handleCommentLike} 
                  onReplyAdded={() => onCommentAdded(post._id)}
                />
              ))
            )}
          </div>

          {/* Form */}
          <div className="mt-4 flex items-center gap-3">
             <div className="flex-1 relative">
              <input
                type="text"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="Write a comment..."
                className="w-full bg-slate-100 dark:bg-slate-800/50 rounded-full py-2.5 px-4 text-xs outline-none focus:ring-1 focus:ring-blue-500/30 font-medium"
                onKeyDown={(e) => e.key === "Enter" && handleCommentSubmit()}
              />
              <button 
                onClick={handleCommentSubmit}
                disabled={isSubmitting || !commentContent.trim()}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-700 disabled:opacity-30"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// ─── CreatePostBox ─────────────────────────────────────────────────────────────

const CreatePostBox = ({
  user,
  onPostCreated,
}: {
  user: NonNullable<ReturnType<typeof useAuth>["user"]>;
  onPostCreated: (post: ApiPost) => void;
}) => {
  const [content, setContent] = useState("");
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handlePost = async () => {
    if (!content.trim()) {
      toast.error("Write something first!");
      return;
    }
    setIsPosting(true);
    try {
      const fd = new FormData();
      fd.append("content", content);
      fd.append("visibility", visibility);
      if (file) fd.append("media", file);
      const newPost = await createPost(fd);
      onPostCreated(newPost);
      setContent("");
      setFile(null);
      setPreview(null);
      toast.success("Post published!");
    } catch {
      toast.error("Failed to publish post.");
    } finally {
      setIsPosting(false);
    }
  };

  const authorAvatar = user.profileImage || `https://i.pravatar.cc/150?u=${user._id}`;
  const authorName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="card-premium p-5">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-10 h-10 flex-shrink-0">
          <Image src={authorAvatar} alt={authorName} width={40} height={40} className="rounded-full object-cover" />
        </div>
        <div className="flex-1 relative">
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`What's on your mind, ${user.firstName}?`}
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-blue-500/30 transition-all outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) handlePost();
            }}
          />
        </div>
      </div>

      {preview && (
        <div className="relative mb-4 rounded-xl overflow-hidden h-48">
          <Image src={preview} alt="Preview" fill className="object-cover" />
          <button
            onClick={() => { setFile(null); setPreview(null); }}
            className="absolute top-2 right-2 bg-black/50 text-white rounded-full px-2 py-0.5 text-xs font-bold hover:bg-black/70 transition"
          >
            Remove
          </button>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800/50">
        <div className="flex items-center gap-1 sm:gap-2">
          <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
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

          <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block"></div>

          <select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value as any)}
            className="bg-transparent text-xs font-bold text-slate-500 dark:text-slate-400 outline-none cursor-pointer hover:text-blue-600 transition"
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </div>
        <button
          onClick={handlePost}
          disabled={isPosting}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 disabled:opacity-60 transition shadow-lg shadow-blue-600/20 active:scale-95"
        >
          {isPosting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          Post
        </button>
      </div>
    </div>
  );
};

// ─── MainFeed ─────────────────────────────────────────────────────────────────

const MainFeed = () => {
  const { user, isLoading } = useAuth();
  const storyRef = useRef<HTMLDivElement>(null);
  const storyInputRef = useRef<HTMLInputElement>(null);
  
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  
  const [apiStories, setApiStories] = useState<ApiStory[]>([]);
  const [isLoadingStories, setIsLoadingStories] = useState(true);
  const [isUploadingStory, setIsUploadingStory] = useState(false);

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      setIsLoadingPosts(false);
      setIsLoadingStories(false);
      return;
    }
    
    const fetchData = async () => {
      try {
        const [postsData, storiesData] = await Promise.all([
          getPublicPosts(),
          getStories()
        ]);
        setPosts(postsData);
        setApiStories(storiesData);
      } catch {
        toast.error("Failed to load feed data.");
      } finally {
        setIsLoadingPosts(false);
        setIsLoadingStories(false);
      }
    };
    fetchData();
  }, [user, isLoading]);

  const handleLikeToggle = async (postId: string) => {
    if (!user) {
      toast.error("Please log in to like posts.");
      return;
    }
    try {
      const updated = await togglePostLike(postId);
      setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
    } catch {
      toast.error("Failed to update like.");
    }
  };

  const handlePostCreated = (newPost: ApiPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleCommentAdded = (postId: string) => {
    setPosts((prev) => prev.map(p => p._id === postId ? { ...p, commentCount: (p.commentCount || 0) + 1 } : p));
  };

  const handleStoryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!user) {
      toast.error("Please login to create a story.");
      return;
    }

    setIsUploadingStory(true);
    const toastId = toast.loading("Uploading story...");
    try {
      const formData = new FormData();
      formData.append("media", file);
      const newStory = await createStory(formData);
      setApiStories((prev) => [newStory, ...prev]);
      toast.success("Story shared!", { id: toastId });
    } catch {
      toast.error("Failed to upload story.", { id: toastId });
    } finally {
      setIsUploadingStory(false);
      if (storyInputRef.current) storyInputRef.current.value = "";
    }
  };

  const scrollStories = (direction: "left" | "right") => {
    if (storyRef.current) {
      storyRef.current.scrollBy({ left: direction === "left" ? -300 : 300, behavior: "smooth" });
    }
  };

  if (!isLoading && !user) {
    return (
      <main className="flex-1 max-w-[700px] w-full h-full flex flex-col justify-center py-20 pb-40">
        <div className="card-premium p-10 max-w-xl w-full mx-auto text-center relative overflow-hidden group border border-slate-200/50 dark:border-slate-800/50 shadow-2xl">
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-700"></div>
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all duration-700"></div>
          
          <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2rem] mx-auto mb-8 flex items-center justify-center shadow-lg shadow-blue-500/20 transform group-hover:scale-110 transition-transform duration-500 relative z-10 rotate-3 group-hover:rotate-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          </div>
          
          <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-4 relative z-10 tracking-tight">Access Restricted</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium relative z-10 leading-relaxed max-w-sm mx-auto">
            BuddyScript is a premium, private community. Sign in to view your friends&apos; posts, leave comments, and share your own stories. 
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <a href="/login" className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95 flex-1 sm:flex-none">
              Sign In Now
            </a>
            <a href="/register" className="px-8 py-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-2xl transition-all active:scale-95 border border-slate-200 dark:border-slate-700 flex-1 sm:flex-none">
              Create Account
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-[700px] w-full h-full flex flex-col gap-6 overflow-y-auto scrollbar-hide scroll-smooth pr-1">
      {/* Stories Section */}
      <div className="relative group">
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

        <div ref={storyRef} className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2 px-1">
          {/* Your Story */}
          <div 
            onClick={() => storyInputRef.current?.click()}
            className="min-w-[130px] h-[180px] relative rounded-xl overflow-hidden cursor-pointer group/story flex-shrink-0 bg-slate-200 dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-800"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 font-bold"></div>
            <Image
              src={user?.profileImage || "https://images.unsplash.com/photo-1549492423-400259a2e574?w=400&q=80"}
              alt="My story background"
              fill
              className="object-cover group-hover/story:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-[120px] left-1/2 -translate-x-1/2 z-20">
              <div className="w-9 h-9 rounded-full bg-blue-600 border-4 border-white dark:border-slate-800 flex items-center justify-center text-white shadow-xl">
                {isUploadingStory ? <Loader2 size={20} className="animate-spin" /> : <Plus size={20} strokeWidth={3} />}
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-3 text-center z-20">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Your Story</span>
            </div>
            <input 
              ref={storyInputRef}
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleStoryUpload} 
            />
          </div>

          {isLoadingStories ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="min-w-[130px] h-[180px] rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
            ))
          ) : (
            apiStories.map((story) => (
              <motion.div
                key={story._id}
                whileHover={{ scale: 1.02 }}
                className="min-w-[130px] h-[180px] relative rounded-xl overflow-hidden cursor-pointer group/story flex-shrink-0 shadow-sm border border-slate-100 dark:border-slate-800"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 transition-opacity"></div>
                <Image
                  src={story.media}
                  alt={`${story.author.firstName}'s story`}
                  fill
                  className="object-cover group-hover/story:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20">
                  <div className="p-[2px] rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-800 w-9 h-9 relative overflow-hidden">
                    <Image src={getAuthorAvatar(story.author)} alt={story.author.firstName} width={32} height={32} className="rounded-full object-cover" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-3 px-3 z-20">
                  <span className="text-xs font-bold text-white truncate block">{story.author.firstName} {story.author.lastName}</span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Create Post Box (only when logged in) */}
      {user && <CreatePostBox user={user} onPostCreated={handlePostCreated} />}

      {/* Posts Feed */}
      <div className="space-y-4 pb-20">
        {isLoadingPosts ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 size={36} className="animate-spin text-blue-500" />
            <p className="text-sm font-medium text-slate-500">Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-medium text-sm">
            No posts yet. Be the first to share something!
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              currentUserId={user?._id ?? null}
              onLikeToggle={handleLikeToggle}
              onCommentAdded={handleCommentAdded}
            />
          ))
        )}
      </div>
    </main>
  );
};

export default MainFeed;
