import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authServices from "../../../features/dashboard/service/authService";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState({ email: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError({ email: "" });

    try {
      const res = await authServices.forgotPassword(email);

      if (res?.success) {
        navigate("/reset-password");
      }
    } catch (error) {
      const serverMessage =
        error.response?.data?.message || "Forgot Password failed";
      const field = error.response?.data?.field;

      setError({
        email: field === "email" ? serverMessage : "",
      });
    }
  };

  return (
    <div className="w-screen min-h-screen flex items-center justify-center bg-[#ffffff]">
      <div className="w-[340px] bg-white px-[30px] py-[40px] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        <form onSubmit={handleSubmit}>
          
          <h2 className="text-center mb-8 text-[20px] font-bold text-[#000000]">
            Forgot Password
          </h2>

          <label className="text-[12px] font-normal mb-1 block">
            Email
          </label>

          <input
            className={`w-full py-[12px] pl-[12px] pr-[40px] border rounded mb-3 rounded-[4px] ${
              error.email ? "border-red-700 mb-0" : "border-gray-300"
            }`}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {error.email && (
            <span className="text-red-700 text-[10px] mt-1 mb-3 block">
              {error.email}
            </span>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#000000] text-white text-[12px] font-bold rounded mb-5 mt-1"
          >
            Reset Password
          </button>

          <p className="text-[12px] text-center text-[#000000]">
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

export default ForgotPassword;