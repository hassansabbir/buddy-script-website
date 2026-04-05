import apiClient from "@/lib/apiClient";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const loginUser = async (payload: LoginPayload) => {
  const res = await apiClient.post("/auth/login", payload);
  return res.data;
};

export const registerUser = async (payload: RegisterPayload) => {
  const res = await apiClient.post("/auth/register", payload);
  return res.data;
};
