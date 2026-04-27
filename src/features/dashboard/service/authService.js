import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const authServices = {

    login: async (email, password) => {
        const response = await axios.post(`${API_URL}/login` ,{ email, password})
        return response.data;
    },

    register: async (userData) =>{
        const response = await axios.post(`${API_URL}/register`, userData)
        return response.data;
    },

    forgotPassword: async (email) => {
        const response = await axios.post (`${API_URL}/forgot-password`, {email})
        return response.data;
    },

    resetPassword: async (userId, currentPassword, newPassword) => {
        const response = await axios.post (`${API_URL}/reset-password`, {
            userId,
            currentPassword,
            newPassword
        });
        return response.data
    }
 
}

export default authServices