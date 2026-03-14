import axiosInstance from "../config/axiosInstance";

export const getUsersApi = async () => {
  try {
    const response = await axiosInstance.get("/admin");
    console.log(response);
    return response.data;
  } catch (error) {
    throw error;
  }
};
