import React, { useId, useState } from "react";
import '../styles/resetPassword.css'
import { Eye, EyeOff } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import authServices from "../../../features/dashboard/service/authService";

const resetPassword = () =>{
    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const navigate = useNavigate()
    const { state } = useLocation()
    const userId = state?.userId
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
      e.preventDefault() 
      setError({
        useId:"",
        currentPassword:"",
        newPassword:""
      })

      try {
          const result = await authServices.resetPassword( userId,  currentPassword, newPassword)
          if (result?.success){
            navigate("/login")
          }
        } catch(error) {
          const serverMessage = error.response?.data?.message || "Reset Password failed"
          const field = error.response?.data?.field
          setError({
            userId: field === "userId" ? serverMessage:"",
            currentPassword: field === "currentPassword" ? serverMessage:"",
            newPassword: field === "newPassword" ? serverMessage:""
          })

        }
      }
 return (
  <div className="reset-password">
        <div className="form-box active">
              <form onSubmit={handleSubmit}>
                <h2>Reset Password</h2>
                <label>Current password</label>
                <div className="wrapped-password">
                    <input 
                      className={error.currentPassword ? "input-error" : ""}
                      type={showCurrentPassword ? "text" : "password"} 
                      placeholder='Enter your password'
                      value={currentPassword} 
                      onChange={(e) =>setCurrentPassword(e.target.value)} 
                      required/>
                    <div className="eye-icon" onClick={() => setShowCurrentPassword(!showCurrentPassword)}>{showCurrentPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</div>
                    {error.currentPassword && <a className="error-msg">{error.currentPassword}</a>}
                </div>
                <label>New Password</label>
                <div className="wrapped-password">
                  <div className="input-field-container">
                      <input
                      className={error.newPassword ? "input-error" : ""}
                      type={showNewPassword ? "text" : "password"} 
                      placeholder='Enter your new password' 
                      value={newPassword} 
                      onChange={(e) => setNewPassword(e.target.value)}
                      required/>
                    <div className="eye-icon" onClick={() => setShowNewPassword(!showNewPassword)}>{showNewPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</div>
                    </div>
                    {error.newPassword && <a className="error-reset">{error.newPassword}</a>}
                </div>
                {error.email && <div className="error-registered">{error.email}</div>}
                <a>Must be an least 8-characters log.</a>
                <button type='submit'>Reset Password</button>
            </form>
        </div>
      </div>
     
    )
}

export default resetPassword