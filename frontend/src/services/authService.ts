import api from "./api";
import type{ LoginRequest, RegisterRequest, LoginResponse } from "../types/auth";

/*export const loginUser = async (data: LoginRequest) => {
  return api.post<LoginResponse>("/auth/login", data);
};
*/
export const loginUser = async (data: LoginRequest) => {
  const formData = new URLSearchParams();
  formData.append("username", data.username);
  formData.append("password", data.password);

  return api.post<LoginResponse>("/auth/login", formData, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
};

export const registerUser = async (data: RegisterRequest) => {
  return api.post("/auth/signup", data);
};