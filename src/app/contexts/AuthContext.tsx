"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import {User} from "../../../types/User";


interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phoneNumber: string, password: string, username?: string) => Promise<void>;
  logout: () => void;
  register: (userData: Partial<User> & { phoneNumber: string; password: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  
  useEffect(() => {
    const savedUser = localStorage.getItem("hospital_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (phoneNumber: string, password: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phoneNumber, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Invalid phone or password");
    }

    const loggedInUser: User = {
  role: data.data.user.role,
  username: data.data.user.name,
  phoneNumber: data.data.user.phoneNumber,
  token: data.data.token,
};
console.log(data)
console.log(loggedInUser);
    setUser(loggedInUser);
    localStorage.setItem("hospital_user", JSON.stringify(loggedInUser));
    toast({ title: "Login successful" });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("hospital_user");
    router.push("/");
  };

  
  const register = async (userData: Partial<User> & { phoneNumber: string; password: string }) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      const newUser: User = {
        id: data.id,
        username: data.name,
        phoneNumber: data.phone,
        role: data.role,
        token: data.token,
      };

      setUser(newUser);
      localStorage.setItem("hospital_user", JSON.stringify(newUser));
      toast({ title: "Registration successful" });
      router.push("/");
    } catch (err: any) {
      throw new Error(err.message || "Something went wrong");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
