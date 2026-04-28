import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import authServices from "../../../features/dashboard/service/authService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const userId = state?.userId;

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [error, setError] = useState({
    userId: "",
    currentPassword: "",
    newPassword: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError({
      userId: "",
      currentPassword: "",
      newPassword: ""
    });

    try {
      const result = await authServices.resetPassword(
        userId,
        currentPassword,
        newPassword
      );

      if (result?.success) {
        navigate("/login");
      }
    } catch (err) {
      const serverMessage =
        err.response?.data?.message || "Reset Password failed";
      const field = err.response?.data?.field;

      setError({
        userId: field === "userId" ? serverMessage : "",
        currentPassword:
          field === "currentPassword" ? serverMessage : "",
        newPassword:
          field === "newPassword" ? serverMessage : ""
      });
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#f5f5f5]">
      <div className="w-[340px] bg-white py-[40px] px-[30px] rounded-[12px] shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        
        <form onSubmit={handleSubmit}>
          
          {/* Title */}
          <h2 className="text-center mb-[30px] text-[20px] font-bold text-[#000000]">
            Reset Password
          </h2>

          {/* Current Password */}
          <label className="text-[12px] mb-[6px] block text-[#000000]">
            Current password
          </label>
          <div className="relative mb-[5px] flex items-center">
            <input
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
              required
              className={`w-full py-[10px] px-[12px] border rounded-[4px] ${
                error.currentPassword
                  ? "border-[#bb0000]"
                  : "border-[#ddd]"
              }`}
            />

            <div
              className="absolute right-[12px] top-[40%] -translate-y-1/2 text-[#666] cursor-pointer z-[5]"
              onClick={() =>
                setShowCurrentPassword(!showCurrentPassword)
              }
            >
              {showCurrentPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </div>
          </div>

          {error.currentPassword && (
            <p className="text-[#bb0000] text-[10px] mt-[4px] mb-[10px] text-left">
              {error.currentPassword}
            </p>
          )}

          {/* New Password */}
          <label className="text-[12px] mb-[6px] block text-[#000000]">
            New Password
          </label>
          <div className="relative mb-[5px] flex items-center">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter your new password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
              required
              className={`w-full py-[10px] px-[12px] border rounded-[4px] ${
                error.newPassword
                  ? "border-[#bb0000]"
                  : "border-[#ddd]"
              }`}
            />

            <div
              className="absolute right-[12px] top-[40%] -translate-y-1/2 text-[#666] cursor-pointer z-[5]"
              onClick={() =>
                setShowNewPassword(!showNewPassword)
              }
            >
              {showNewPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </div>
          </div>

          {/* Error Box */}
          {error.newPassword && (
            <div className="text-[#710000] bg-[#FFC4C4] p-[12px] text-[12px] mb-[10px] text-left">
              {error.newPassword}
            </div>
          )}

          {/* Info */}
          <span className="text-[12px] text-left mb-[10px] mt-[5px] text-[#000000]">
            Must be at least 8 characters long.
          </span>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-[12px] bg-[#000000] text-white rounded-[5px] text-[12px] font-bold mt-[10px] mb-[20px]"
          >
            Reset Password
          </button>

        </form>
      </div>
    </div>
  );
};

export default ResetPassword;