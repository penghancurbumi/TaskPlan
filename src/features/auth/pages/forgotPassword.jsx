import React from "react";
import '../styles/forgotPassword.css';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import authServices from "../../../features/dashboard/service/authService";


const forgotPassword = () =>{
    const navigate = useNavigate()
    const [Email, setEmail] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async(e) => {
        e.preventDefault()
        setError({email:""})

        try {
            const res = await authServices.forgotPassword(Email)
            if(res?.success){
            }navigate('/reset-password')
        
    } catch (error){
        const serverMessage = error.response?.data?.message || "Forgot Password failed"
        const field = error.response?.data?.field

        setError({
            email: field === "email" ? serverMessage:""
        })
    }
}
    return(
        <div className="f-password">
            <div className="form-box active">
                <form onSubmit={handleSubmit}>
                <h2>Forgot Password</h2>
                <label>Email</label>
                <input
                className={error.email ? "input-error" : ""} 
                type="email" placeholder="Enter your email" value={Email} 
                onChange={(e) => setEmail(e.target.value)}required/>
                {error.email && <a className="error-msg">{error.email}</a>}
                <button type="submit">Reset Password</button>
                <p>Don't have an account? <span className='link' onClick={() => navigate('/register')}>Sign Up</span></p>
                </form>
            </div>
        </div>    
    )
}

export default forgotPassword