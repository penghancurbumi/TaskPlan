import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import authServices from "../../../features/dashboard/service/authService";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError({ email: "", password: "" });

    try {
      const result = await authServices.login(email, password);
      if (result?.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      const serverMessage =
        err.response?.data?.message || "Login failed";
      const field = err.response?.data?.field;

      setError({
        email: field === "email" ? serverMessage : "",
        password: field === "password" ? serverMessage : "",
      });
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#ffffff]">
      <div className="w-[340px] bg-white py-[40px] px-[30px] rounded-[12px] shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        
        <form onSubmit={handleSubmit}>
          
          {/* Title */}
          <h2 className="text-center mb-[30px] text-[30px] font-bold text-[#000000]">
            Login
          </h2>

          {/* Email */}
          <label className="text-[12px] font-normal block mb-[6px] text-[#000000]">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="off"
            required
            className={`w-full py-[12px] pr-[40px] pl-[12px] border rounded-[4px] mb-[10px] ${
              error.email ? "border-[#bb0000]" : "border-[#ddd]"
            }`}
          />
          {error.email && (
            <p className="text-[#bb0000] text-[10px] mt-[4px] mb-[10px] text-left">
              {error.email}
            </p>
          )}

          {/* Password */}
          <label className="text-[12px] font-normal block mb-[6px] text-[#000000]">
            Password
          </label>
          <div className="relative w-full mb-[15px] flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={`w-full py-[12px] pr-[40px] pl-[12px] border rounded-[4px] ${
                error.password ? "border-[#bb0000]" : "border-[#ddd]"
              }`}
            />

            {/* Eye Icon */}
            <div
              className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#666] cursor-pointer flex items-center justify-center"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>

          {error.password && (
            <p className="text-[#bb0000] text-[10px] mt-[4px] mb-[10px] text-left w-full">
              {error.password}
            </p>
          )}

          {/* Forgot Password */}
          <span
            className="block text-left text-[#000000] font-bold text-[13px] cursor-pointer mb-[10px]"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password
          </span>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-[12px] bg-[#000000] text-white rounded-[5px] text-[12px] font-bold mt-[6px] mb-[20px] cursor-pointer"
          >
            Login
          </button>

          {/* Footer */}
          <p className="text-[12px] text-center mt-[5px] mb-[10px] text-[#000000]">
            Don't have an account?{" "}
            <span
              className="font-bold cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Sign Up
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;