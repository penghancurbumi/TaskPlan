import React, {useState} from "react";
import '../styles/register.css'; 
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {Eye,EyeOff} from  "lucide-react";
import authServices from "../../../features/dashboard/service/authService";

const Register = () =>{
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const navigate = useNavigate();
    const [error, setError] = useState({
        email: "",
        password: "",
        confirmPassword: ""
    });

    const register = async(e) => {
        e.preventDefault();

        const newError = {
            email:"",
            password:"",
            confirmPassword:""
        }

        if (password.length < 8){
            newError.password="Password must be at least 8 character"
        }
          if (password !== confirmPassword){
            newError.confirmPassword="password are not the same"
        }
        if (newError.password || newError.confirmPassword) {
            setError(newError);
            return;
        }
        try{
            const result = await authServices.register({email, password, confirmPassword})
            if (result?.success) {
                navigate('/success-register')
            }
        }catch (error){

            const serverMessage = error.response?.data?.message || "Registration failed"
            const field = error.response?.data?.field

            setError({
                email: field === "email" ? serverMessage: "",
                password: field === "password" ? serverMessage: "",
                confirmPassword: field === "confirmPassword" ? serverMessage : ""
            })
        }
    }
    return(
        <div className="register">
            <div className ="form-box active">
            <form onSubmit ={register}> 
                <h2>Sign Up</h2>
                <label>Email</label>
                <div className="input-field-container">
                <input
                    type="email" name="email" 
                    placeholder="Enter Your email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    autoComplete="off" 
                    required/>
                </div>
                <label>Password</label>
                <div className="wrapper-password">
                    <div className="input-field-container">
                    <input 
                        className={error.password ? "input-error" : ""}
                        type={showPassword ? "text" : "password"} 
                        placeholder="Enter Your Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required/>
                    <div className="eye-icon" onClick = {() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</div>
                </div>
                {error.password && <a className="error-msg">{error.password}</a>}
                </div>
                <label>Confirm Password</label>
                <div className="wrapper-confirmpassword">
                    <div className="input-field-container">
                    <input 
                    className={error.confirmPassword ? "input-error" : ""}
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="confirm your password" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required/>
                    <div className="eye-icon" onClick = {() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</div>
                    </div>
                    {error.confirmPassword && <a className="error-msg">{error.confirmPassword}</a>}
                </div>
                {error.email && <div className="error-registered">{error.email}</div>}
                <button type="submit">Sign Up</button>
                <p> Already have an account? <span className='link' onClick={() => navigate('/login')} > Login </span></p>
          </form>
        </div>
        </div> 
    )
}

export default Register