import axiosInstance from "../config/axiosInstance";

export const registerApi = async (payload) => {
  try {
    console.log(payload)
    const response = await axiosInstance.post("/auth/register", payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const loginApi = async (payload) => {
  try {
    console.log(payload)
    const response = await axiosInstance.post("/auth/login", payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const logoutApi = async () => {
  try {
    const response = await axiosInstance.post("/auth/logout");
    return response.data;
  } catch (error) {
    throw error;
  }
};
