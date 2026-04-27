import React, { useState } from "react";
import {useNavigate} from "react-router-dom"
import {Eye, EyeOff} from "lucide-react"
import '../styles/login.css';
import authServices from "../../../features/dashboard/service/authService";

const login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError({email:"", password:""})

        try {
            const result = await authServices.login(email, password)
            if (result?.success) {
                navigate('/dashboard')
            }
        } catch (err) {
            const serverMessage = err.response?.data?.message || "login failed"
            const field = err.response?.data?.field
            setError({
                email: field === "email" ? serverMessage:  "",
                password: field === "password" ? serverMessage: ""
            })
        }
    }

    return( 
        <div className="login-page">
            <div className="form-box active">
                <form onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    <label>Email</label>
                    <div className="input-field-container">
                    <input
                        className={error.email? "input-error" : ""}
                        type="email" name="email" 
                        placeholder="Enter Your email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        autoComplete="off" 
                        required/>
                        {error.email && <a className="error-msg">{error.email}</a>}
                    </div>
                    <label>Password</label>
                    <div className="wrapper-password">
                        <div className="input-field-container">
                        <input 
                            className={error.password ? "input-error" : ""}
                            type={showPassword ? "text" : "password"} 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password" 
                            required/>
                    <div className="eye-icon" onClick = {() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</div>
                    </div>
                    {error.password && <a className="error-msg">{error.password}</a>}
                    </div>
                    <a className="forgot-password" onClick={() => navigate('/forgot-password')}>Forgot Password</a>
                    <button type="submit">Login</button>
                    <p>Don't have an account? <span className='link' onClick={() => navigate('/register')}>Sign Up</span></p>
                </form>
            </div>
        </div>      
    )
}

export default login