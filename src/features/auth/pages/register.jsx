import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import authServices from "../../../features/dashboard/service/authService";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();

    const newError = {
      email: "",
      password: "",
      confirmPassword: "",
    };

    if (password.length < 8) {
      newError.password = "Password must be at least 8 character";
    }

    if (password !== confirmPassword) {
      newError.confirmPassword = "Password are not the same";
    }

    if (newError.password || newError.confirmPassword) {
      setError(newError);
      return;
    }

    try {
      const result = await authServices.register({
        email,
        password,
        confirmPassword,
      });

      if (result?.success) {
        navigate("/success-register");
      }
    } catch (error) {
      const serverMessage =
        error.response?.data?.message || "Registration failed";
      const field = error.response?.data?.field;

      setError({
        email: field === "email" ? serverMessage : "",
        password: field === "password" ? serverMessage : "",
        confirmPassword:
          field === "confirmPassword" ? serverMessage : "",
      });
    }
  };

  return (
    <div className="flex items-center justify-center w-screen min-h-screen bg-[#f5f5f5]">
      <div className="w-[340px] bg-white px-[30px] py-[40px] rounded-[12px] shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        
        <form onSubmit={register}>
          
          {/* TITLE */}
          <h2 className="text-center mb-[30px] font-bold text-[30px] text-[#000000]">
            Sign Up
          </h2>

          {/* EMAIL */}
          <label className="block text-[12px] font-normal mb-[6px] text-[#000000]">
            Email
          </label>
          <input
            className="w-full py-[12px] pl-[12px] pr-[40px] border border-[#ddd] rounded-[4px] mb-[10px]"
            type="email"
            placeholder="Enter Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <label className="block text-[12px] mb-[6px] text-[#000000]">
            Password
          </label>

          <div className="flex flex-col w-full mb-[15px]">
            <div className="relative w-full">
              <input
                className={`w-full py-[12px] pl-[12px] pr-[40px] border rounded-[4px] ${
                  error.password
                    ? "border-[#bb0000]"
                    : "border-[#ddd]"
                }`}
                type={showPassword ? "text" : "password"}
                placeholder="Enter Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div
                className="absolute top-1/2 right-[12px] -translate-y-1/2 cursor-pointer text-[#666] flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
            </div>

            {error.password && (
              <span className="text-[#bb0000] text-[10px] mt-[4px] block">
                {error.password}
              </span>
            )}
          </div>

          {/* CONFIRM PASSWORD */}
          <label className="block text-[12px] mb-[6px] text-[#000000]">
            Confirm Password
          </label>

          <div className="flex flex-col w-full mb-[15px]">
            <div className="relative w-full">
              <input
                className={`w-full py-[12px] pl-[12px] pr-[40px] border rounded-[4px] ${
                  error.confirmPassword
                    ? "border-[#bb0000]"
                    : "border-[#ddd]"
                }`}
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                required
              />

              <div
                className="absolute top-1/2 right-[12px] -translate-y-1/2 cursor-pointer text-[#666] flex items-center"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </div>
            </div>

            {error.confirmPassword && (
              <span className="text-[#bb0000] text-[10px] mt-[4px] block">
                {error.confirmPassword}
              </span>
            )}
          </div>

          {/* ERROR EMAIL */}
          {error.email && (
            <div className="bg-[#FFC4C4] text-[#710000] text-[12px] p-[12px] mb-[10px] text-left">
              {error.email}
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-[12px] bg-[#000000] text-white text-[12px] font-bold rounded-[5px] mb-[20px]"
          >
            Sign Up
          </button>

          {/* LINK */}
          <p className="text-[12px] text-center mt-[5px] mb-[10px] text-[#000000]">
            Already have an account?{" "}
            <span
              className="font-bold cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;