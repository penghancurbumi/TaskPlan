import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

export default function VerifyToken() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [message, setMessage] = useState("Verifying...");

    useEffect(() => {
        const verifyEmail = async () => {
            try {
                const res = await axios.get(
                    `http://localhost:3000/auth/verify-email?token=${token}`
                );

                setMessage(res.data.message);
            } catch (err) {
                setMessage(
                    err.response?.data?.message || "Verification failed"
                );
            }
        };

        if (token) {
            verifyEmail();
        } else {
            setMessage("Invalid token");
        }
    }, [token]);

    return (
        <div>
            <h2>{message}</h2>
        </div>
    );
}