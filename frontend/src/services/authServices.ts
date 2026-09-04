import axios from "axios";
import type { UserType } from "../types/UserTypes";
import api from "../utils/api";

const backendUrl =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export const loginWithGithub = (): void => {
  window.location.href = `${backendUrl}/api/auth/github`;
};

export const getUserData = async (): Promise<UserType | null> => {
  try {
    const response = await api.get<{
      success: boolean;
      user: UserType;
    }>("/auth/getUser");

    return response.data.user;
  } catch (error) {
    if (axios.isAxiosError(error) &&error.response?.status === 401) {
      return null;
    }

    console.error("Error fetching user data:", error);

    throw error;
  }
};

export const logoutUser = async() =>{
  try {
    const response = await api.get("/auth/logout");
    return response.data;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
}