export type UserRole = "ADMIN" | "DOCTOR" | "ASSISTANT" | "PATIENT";

export interface User {
  id ?: string;
  username: string;
  role: UserRole;
  avatar?: string;
  phoneNumber?: string;
  department?: string;
  specialization?: string;
  token?: string;
}