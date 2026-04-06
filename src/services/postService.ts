import apiClient from "@/lib/apiClient";

export interface ApiPost {
  _id: string;
  author: {
    _id: string;
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
  content: string;
  media?: string;
  visibility: string;
  likes: string[];
  commentCount: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export const getPublicPosts = async (): Promise<ApiPost[]> => {
  const res = await apiClient.get("/posts");
  return res.data.data;
};

export const createPost = async (formData: FormData): Promise<ApiPost> => {
  const res = await apiClient.post("/posts", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data;
};

export const togglePostLike = async (postId: string): Promise<ApiPost> => {
  const res = await apiClient.patch(`/posts/${postId}/like`);
  return res.data.data;
};
