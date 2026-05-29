import { http } from "./http";

export type AuthUser = {
  id: string;
  email: string;
  role: "USER" | "ADMIN";
  name?: string | null;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export async function registerUser(payload: {
  email: string;
  password: string;
}) {
  const { data } = await http.post<AuthResponse>("/api/auth/register", payload);
  return data;
}

export async function loginUser(payload: {
  email: string;
  password: string;
}) {
  const { data } = await http.post<AuthResponse>("/api/auth/login", payload);
  return data;
}