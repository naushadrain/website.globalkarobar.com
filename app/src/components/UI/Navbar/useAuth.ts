"use client";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("customer_token");
    setIsLogin(Boolean(token));
  }, []);

  return isLogin;
};
