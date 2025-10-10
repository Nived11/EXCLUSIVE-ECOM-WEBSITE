import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { loginUser, loading, error } = useLogin();
  const navigate = useNavigate();

  const handleChange = (e: any) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await loginUser({ email: formData.email, password: formData.password });
    if (res) {
      // redirect after successful login
      navigate("/");
    }
  };

  return (
    <div className="flex items-center justify-center py-4 lg:py-8 mb-10">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[250px] items-center">
        {/* Left Side - Image */}
        <div className="hidden lg:block">
          <div className="h-[580px] w-[800px]">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
              alt="Shopping Cart with Phone"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full max-w-md mx-auto lg:mx-0 px-4 sm:px-0">
          <div className="mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Log in to Exclusive
            </h2>
            <p className="text-gray-600 text-sm">Enter your details below</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <p className="text-red-500">{error}</p>}
            {/* Email or Phone Input */}
            <div>
              <input
                type="text"
                name="email"
                placeholder="Email "
                value={formData.email}
                onChange={handleChange}
                className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-gray-400 focus:outline-none text-gray-900 placeholder-gray-400 transition"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-gray-400 focus:outline-none text-gray-900 placeholder-gray-400 transition"
                required
              />
            </div>

            {/* Login Button and Forgot Password */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-12 py-3 rounded transition disabled:bg-red-400 disabled:cursor-not-allowed"
              >
                  {loading ? "Logging in..." : "Log In"}
              </button>
              <a
                href="/forgot-password"
                className="text-red-500 hover:text-red-600 font-medium text-sm transition whitespace-nowrap"
              >
                Forget Password?
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;