"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface User {
  email: string;
  displayName?: string;
  photoURL?: string;
}

export interface AppointmentData {
  id: string;
  name: string;
  email: string;
  service: string;
  date: string;
  message: string;
  status: "Pending" | "Confirmed" | "Completed";
  createdAt: string;
}

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<User>;
  login: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
  googleSignUp: () => Promise<User>;
  githubSignUp: () => Promise<User>;
  forgetPassword: (email: string) => Promise<void>;
  appointments: AppointmentData[];
  addAppointment: (appointment: Omit<AppointmentData, "id" | "status" | "createdAt">) => Promise<void>;
  cancelAppointment: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<AppointmentData[]>([]);

  // Load user and appointments from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("adc_current_user");
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
      
      const storedApps = localStorage.getItem("adc_appointments");
      if (storedApps) {
        setAppointments(JSON.parse(storedApps));
      }
      setLoading(false);
    }
  }, []);

  // Save current user to localStorage when changed
  const saveUser = (user: User | null) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem("adc_current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("adc_current_user");
    }
  };

  // Simulated email sign up
  const signUp = async (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usersStr = localStorage.getItem("adc_users") || "[]";
        const users = JSON.parse(usersStr) as Array<{ email: string; password: string }>;
        
        if (users.find((u) => u.email === email)) {
          reject(new Error("Email already exists!"));
          return;
        }

        const newUser = { email, password };
        users.push(newUser);
        localStorage.setItem("adc_users", JSON.stringify(users));

        const user: User = { email, displayName: email.split("@")[0] };
        saveUser(user);
        resolve(user);
      }, 500);
    });
  };

  // Simulated email login
  const login = async (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usersStr = localStorage.getItem("adc_users") || "[]";
        const users = JSON.parse(usersStr) as Array<{ email: string; password: string }>;
        
        const matched = users.find((u) => u.email === email && u.password === password);
        if (!matched) {
          reject(new Error("Invalid email or password!"));
          return;
        }

        const user: User = { email, displayName: email.split("@")[0] };
        saveUser(user);
        resolve(user);
      }, 500);
    });
  };

  // Simulated logout
  const logout = async (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        saveUser(null);
        resolve();
      }, 300);
    });
  };

  // Simulated Google login
  const googleSignUp = async (): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const email = "google.user@gmail.com";
        const user: User = { email, displayName: "Google User", photoURL: "https://i.ibb.co/5BfJ4FT/6.jpg" };
        saveUser(user);
        resolve(user);
      }, 500);
    });
  };

  // Simulated GitHub login
  const githubSignUp = async (): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const email = "github.user@github.com";
        const user: User = { email, displayName: "GitHub User", photoURL: "https://i.ibb.co/5BfJ4FT/6.jpg" };
        saveUser(user);
        resolve(user);
      }, 500);
    });
  };

  // Simulated forget password
  const forgetPassword = async (email: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usersStr = localStorage.getItem("adc_users") || "[]";
        const users = JSON.parse(usersStr) as Array<{ email: string }>;
        
        // Let's accept any email, but validate format basically
        if (!email.includes("@")) {
          reject(new Error("Invalid email format!"));
          return;
        }
        resolve();
      }, 500);
    });
  };

  // Appointment management
  const addAppointment = async (appData: Omit<AppointmentData, "id" | "status" | "createdAt">): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newApp: AppointmentData = {
          ...appData,
          id: Math.random().toString(36).substring(2, 9),
          status: "Pending",
          createdAt: new Date().toLocaleDateString(),
        };

        const updated = [newApp, ...appointments];
        setAppointments(updated);
        localStorage.setItem("adc_appointments", JSON.stringify(updated));
        resolve();
      }, 500);
    });
  };

  const cancelAppointment = async (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updated = appointments.filter((app) => app.id !== id);
        setAppointments(updated);
        localStorage.setItem("adc_appointments", JSON.stringify(updated));
        resolve();
      }, 300);
    });
  };

  const value = {
    currentUser,
    loading,
    signUp,
    login,
    logout,
    googleSignUp,
    githubSignUp,
    forgetPassword,
    appointments,
    addAppointment,
    cancelAppointment,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
