import React from "react";
import "./success.css"
import { useNavigate } from "react-router-dom";

const SuccessPage = ({title, message, buttonTeks = "Back to Login", targetRoute ='/login' }) => {
    const navigate = useNavigate();
    return(
        <div className="success-page">
            <div className="form-box active">
                <div className="success-animation">
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                    <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
                    <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" /></svg>
                </div>
                <h2>{title}</h2>
                <p>{message}</p>
                <button onClick={() => navigate(targetRoute)}>{buttonTeks}</button>
            </div>
        </div>
    )
}

export default SuccessPage