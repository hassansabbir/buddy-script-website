import apiClient from "@/lib/apiClient";

export interface ApiComment {
  _id: string;
  postId: string;
  userId: {
    _id: string;
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
  content: string;
  likes: string[];
  createdAt: string;
}

export interface ApiReply {
  _id: string;
  commentId: string;
  userId: {
    _id: string;
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
  content: string;
  likes: string[];
  createdAt: string;
}

export const getCommentsByPostId = async (postId: string): Promise<ApiComment[]> => {
  const res = await apiClient.get(`/comments/${postId}`);
  return res.data.data;
};

export const createComment = async (postId: string, content: string): Promise<ApiComment> => {
  const res = await apiClient.post("/comments", { postId, content });
  return res.data.data;
};

export const toggleCommentLike = async (commentId: string): Promise<ApiComment> => {
  const res = await apiClient.patch(`/comments/${commentId}/like`);
  return res.data.data;
};

export const getRepliesByCommentId = async (commentId: string): Promise<ApiReply[]> => {
  const res = await apiClient.get(`/replies/${commentId}`);
  return res.data.data;
};

export const createReply = async (commentId: string, content: string): Promise<ApiReply> => {
  const res = await apiClient.post("/replies", { commentId, content });
  return res.data.data;
};

export const toggleReplyLike = async (replyId: string): Promise<ApiReply> => {
  const res = await apiClient.patch(`/replies/${replyId}/like`);
  return res.data.data;
};
