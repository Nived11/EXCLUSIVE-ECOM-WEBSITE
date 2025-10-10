import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../../../context/AuthContext";

interface LoginData {
  email: string;
  password: string;
}

export const useLogin = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginUser = async (data: LoginData) => {
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:4000/api/auth/login", // backend login route
        data,
        { withCredentials: true } // to receive cookies
      );

      // Save user info in context
      login({ id: res.data.userId, email: res.data.email });

      setLoading(false);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
      setLoading(false);
      return null;
    }
  };

  return { loginUser, loading, error };
};
