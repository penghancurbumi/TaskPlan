import React from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import { useContext } from "react";

const Profile = () => {
    const {user} = useContext(UserContext);
    const navigate = useNavigate();

    const handleEdit = () => {
        setTimeout(() => {
            navigate("/profile/edit")
        },300)
    }

    return (
        <div className="flex flex-col h-screen">
            <div className="ml-[30px] mr-[30px] mb-[30px] flex flex-col gap-[30px]">
                <span className="text-[var(--text-primary)] text-[30px] block mt-[30px]">Profile</span>

                <div className="flex items-center">
                    <img 
                        src={user.image} 
                        alt="account" 
                        className="h-[100px] w-[100px] rounded-full object-cover mr-[12px]"
                    />
                    <div className="flex flex-col overflow-hidden ml-[10px] gap-[2px]">
                        <div className="text-[15px] font-medium text-[var(--text-primary)]">{user.fullName}</div>
                        <div className="text-[10px] font-medium text-[var(--text-primary)]">{user.email}</div>
                        <div className="text-[10px] font-medium text-[var(--text-primary)]">{user.title}</div>
                    </div>
                </div>

                <div className="flex flex-col gap-[20px] items-start">
                    <form className="grid grid-cols-2 gap-x-[30px] gap-y-[20px] w-full max-w-[800px]">
                        <div className="w-full flex flex-col items-start gap-[15px]">
                            <label className="text-[var(--text-primary)] text-[10px] block font-semibold">Username</label>
                            <span className="text-[var(--text-primary)] text-[12px] font-semibold text-left">{user.username}</span>
                        </div>
                        <div className="w-full flex flex-col items-start gap-[15px]">
                            <label className="text-[var(--text-primary)] text-[10px] block font-semibold">Full Name</label>
                            <span className="text-[var(--text-primary)] text-[12px] font-semibold text-left">{user.fullName}</span>
                        </div>
                        <div className="w-full flex flex-col items-start gap-[15px]">
                            <label className="text-[var(--text-primary)] text-[10px] block font-semibold">Email</label>
                            <span className="text-[var(--text-primary)] text-[12px] font-semibold text-left">{user.email}</span>
                        </div>
                        <div className="w-full flex flex-col items-start gap-[15px]">
                            <label className="text-[var(--text-primary)] text-[10px] block font-semibold">Location</label>
                            <span className="text-[var(--text-primary)] text-[12px] font-semibold text-left">{user.location}</span>
                        </div>
                        <div className="w-full flex flex-col items-start gap-[15px]">
                            <label className="text-[var(--text-primary)] text-[10px] block font-semibold">Bio</label>
                            <span className="text-[var(--text-primary)] text-[12px] font-semibold text-left">{user.bio}</span>
                        </div>
                        <div className="w-full flex flex-col items-start gap-[15px]">
                            <label className="text-[var(--text-primary)] text-[10px] block font-semibold">Title</label>
                            <span className="text-[var(--text-primary)] text-[12px] font-semibold text-left">{user.title}</span>
                        </div>
                    </form>
                    
                    <div className="flex justify-end max-w-[800px]">
                        <button 
                            type="button" 
                            onClick={handleEdit}
                            className="w-[100px] text-[var(--btn-text)] p-[10px] bg-[var(--btn-bg)] rounded-[5px] cursor-pointer"
                            >
                                Edit
                        </button>
                    </div>
                </div>
            </div>
        </div>
);
}

export default Profile