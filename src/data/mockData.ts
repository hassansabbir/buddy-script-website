export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
}

export interface Story {
  id: string;
  userName: string;
  userAvatar: string;
  previewImage: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  time: string;
  likes: number;
  commentsCount: number;
  shares: number;
  visibility: "Public" | "Private" | "Friends";
}

export interface Suggestion {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export const currentUser: User = {
  id: "u-0",
  name: "Dylan Field",
  role: "CEO of Figma",
  avatar: "https://i.pravatar.cc/150?u=dylan",
  isOnline: true,
};

export const stories: Story[] = [
  {
    id: "s-1",
    userName: "Ryan Roslansky",
    userAvatar: "https://i.pravatar.cc/150?u=ryan1",
    previewImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=450&fit=crop",
  },
  {
    id: "s-2",
    userName: "Ryan Roslansky",
    userAvatar: "https://i.pravatar.cc/150?u=ryan2",
    previewImage: "https://images.unsplash.com/photo-1517404215738-15263e9f9178?w=300&h=450&fit=crop",
  },
  {
    id: "s-3",
    userName: "Ryan Roslansky",
    userAvatar: "https://i.pravatar.cc/150?u=ryan3",
    previewImage: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=300&h=450&fit=crop",
  },
  {
    id: "s-4",
    userName: "Ryan Roslansky",
    userAvatar: "https://i.pravatar.cc/150?u=ryan4",
    previewImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=450&fit=crop",
  },
];

export const posts: Post[] = [
  {
    id: "p-1",
    author: {
      id: "u-1",
      name: "Karim Saif",
      role: "Software Engineer",
      avatar: "https://i.pravatar.cc/150?u=karim",
      isOnline: true,
    },
    content: "Healthy Tracking App. I've been working on this for a while now and I'm so excited to finally share it with you all!",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
    time: "5 minute ago",
    visibility: "Public",
    likes: 124,
    commentsCount: 23,
    shares: 5,
  },
  {
    id: "p-2",
    author: {
      id: "u-2",
      name: "Steve Jobs",
      role: "CEO of Apple",
      avatar: "https://i.pravatar.cc/150?u=steve",
      isOnline: true,
    },
    content: "Design is not just what it looks like and feels like. Design is how it works.",
    time: "2 hours ago",
    visibility: "Public",
    likes: 850,
    commentsCount: 45,
    shares: 120,
  }
];

export const suggestions: Suggestion[] = [
  { id: "sg-1", name: "Steve Jobs", role: "CEO of Apple", avatar: "https://i.pravatar.cc/150?u=steve" },
  { id: "sg-2", name: "Ryan Roslansky", role: "CEO of LinkedIn", avatar: "https://i.pravatar.cc/150?u=ryan" },
  { id: "sg-3", name: "Dylan Field", role: "CEO of Figma", avatar: "https://i.pravatar.cc/150?u=dylan" },
];

export const friendsList: User[] = [
  { id: "f-1", name: "Steve Jobs", role: "CEO of Apple", avatar: "https://i.pravatar.cc/150?u=steve", isOnline: false, lastSeen: "5 minute ago" },
  { id: "f-2", name: "Ryan Roslansky", role: "CEO of LinkedIn", avatar: "https://i.pravatar.cc/150?u=ryan", isOnline: true },
  { id: "f-3", name: "Dylan Field", role: "CEO of Figma", avatar: "https://i.pravatar.cc/150?u=dylan", isOnline: true },
  { id: "f-4", name: "Steve Jobs", role: "CEO of Apple", avatar: "https://i.pravatar.cc/150?u=steve2", isOnline: false, lastSeen: "5 minute ago" },
  { id: "f-5", name: "Ryan Roslansky", role: "CEO of LinkedIn", avatar: "https://i.pravatar.cc/150?u=ryan2", isOnline: true },
];

export interface EventItem {
  id: string;
  title: string;
  day: string;
  month: string;
  location: string;
  image: string;
}

export const eventsList: EventItem[] = [
  {
    id: "e-1",
    title: "No more terrorism no more cry",
    day: "10",
    month: "Jul",
    location: "17 People Going",
    image: "/src/assets/images/feed_event1.png"
  },
  {
    id: "e-2",
    title: "No more terrorism no more cry",
    day: "10",
    month: "Jul",
    location: "17 People Going",
    image: "/src/assets/images/feed_event1.png"
  }
];
