import apiClient from '../lib/apiClient';

export const getMe = async () => {
  const response = await apiClient.get('/users/me');
  return response.data.data;
};

export const updateProfile = async (userData: any) => {
  const response = await apiClient.patch('/users/update-profile', userData);
  return response.data.data;
};
