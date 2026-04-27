import React, { useRef, useState, useContext } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";



const Edit = () => {
    const {user, updateUser} = useContext(UserContext)
    const navigate = useNavigate()
    const [form, setForm] = useState(user);
    const fileRef = useRef(null)
   

    const handleChange =(e) => {
        setForm({...form, [e.target.name] : e.target.value})
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if(file) {
            setForm({...form, image: URL.createObjectURL(file)})
        }
    }

    const handleUpdate = () => {
        updateUser(form)
        navigate("/profile")
    }

    return(
        <div className="flex flex-col h-screen w-full">
            <div className="ml-[30px] mr-[30px] mb-[30px] flex flex-col gap-[30px]">
                <div className="flex items-center flex-start mt-[30px]">
                     <span className="text-[var(--text-primary)] text-[30px] flex text-center" onClick={()=> navigate('/profile')}>Profile</span>
                     <IoIosArrowForward className="w-[25px] h-[25px] flex text-center"/>
                    <span className="text-[var(--text-primary)] text-[30px] flex text-center">Edit</span>
                </div>

                <div className="flex items-center">
                    <img 
                        src={form.image} 
                        alt="profile"
                        className="h-[100px] w-[100px] rounded-full object-cover mr-[12px]" />
                    <button 
                        onClick={() => fileRef.current.click()}
                        className="w-auto px-[10px] py-[10px] text-[var(--text-primary)] bg-transparent 
                        border border-[var(--border-color)] rounded cursor-pointer ml-[10px]">Edit</button>
                    <input 
                        type="file"
                        ref={fileRef}
                        style={{display:'none'}}
                        onChange={handleImageChange}
                    />
                </div>
                
                <div className="flex flex-col gap-[20px] items-start">
                    <form className="grid grid-cols-2 gap-x-[30px] w-full max-w-[800px] border-box">
                        <div className="w-full flex flex-col">
                            <label className="text-[var(--text-primary)] text-[10px] block font-medium">Username</label>
                            <input 
                                name="username"
                                value={form.username}
                                onChange={handleChange}
                                className="w-full flex outline-none bg-transparent rounded text-[var(--text-primary)] border border-[var(--border-color)]
                                h-[40px] mb-[5px] border-box"
                            />
                        </div>

                        <div className="w-full flex flex-col">
                            <label className="text-[var(--text-primary)] text-[10px] block font-medium">Full Name</label>
                            <input
                                name="fullName"
                                value={form.fullName}
                                onChange={handleChange}
                                className="w-full flex outline-none bg-transparent rounded text-[var(--text-primary)] border border-[var(--border-color)]
                                h-[40px] mb-[5px] border-box"
                            />
                        </div>

                        <div className="w-full flex flex-col">
                            <label className="text-[var(--text-primary)] text-[10px] block font-medium">Email</label>
                            <input 
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full flex outline-none bg-transparent rounded text-[var(--text-primary)] border border-[var(--border-color)]
                                h-[40px] mb-[5px] border-box"
                            />
                        </div>

                        <div className="w-full flex flex-col">
                            <label className="text-[var(--text-primary)] text-[10px] block font-medium">Location</label>
                            <input
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                className="w-full flex outline-none bg-transparent rounded text-[var(--text-primary)] border border-[var(--border-color)]
                                h-[40px] mb-[5px] border-box" 
                            />
                        </div>
                        <div className="w-full flex flex-col">
                            <label className="text-[var(--text-primary)] text-[10px] block font-medium">Bio</label>
                            <textarea
                                name="bio"
                                value={form.bio}
                                onChange={handleChange}
                                className="w-full flex outline-none bg-transparent rounded text-[var(--text-primary)] border border-[var(--border-color)]
                                h-[40px] mb-[5px] border-box resize-none h-[100px]"
                            />
                        </div>
                        <div className="w-full flex flex-col">
                            <label className="text-[var(--text-primary)] text-[10px] block font-medium">Title</label>
                            <input 
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                className="w-full flex outline-none bg-transparent rounded text-[var(--text-primary)] border border-[var(--border-color)]
                                h-[40px] mb-[5px] border-box"
                            />
                        </div>
                    </form>
                    
                    <div className="flex justify-end max-w-[800px]">
                        <button 
                        type="button" 
                        onClick={handleUpdate}
                        className="w-[100px] text-[var(--btn-text)] p-[10px] bg-[var(--btn-bg)] rounded-[5px] cursor-pointer"
                        >
                            Update
                    </button>
                    </div>
                </div>    
            </div>
        </div>
    )
}

export default Edit