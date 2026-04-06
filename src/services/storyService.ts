import apiClient from "@/lib/apiClient";

export interface ApiStory {
  _id: string;
  author: {
    _id: string;
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
  media: string;
  createdAt: string;
}

export const getStories = async (): Promise<ApiStory[]> => {
  const response = await apiClient.get("/stories");
  return response.data.data;
};

export const createStory = async (formData: FormData): Promise<ApiStory> => {
  const response = await apiClient.post("/stories", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data.data;
};
