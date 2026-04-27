import React, {useState, createContext} from "react";
import defaultAccount from "@/assets/account.jpg";

export const UserContext = createContext();

const defaultUser = {
    image: defaultAccount,
    username:"MakeAEnjoy",
    fullName:"Muhammad Al Fakhreza Dwi Putra",
    email:"m.alfakhreza@gmail.com",
    location:"indonesia",
    bio:"-",
    title:"Software Engineer"

}
export const UserProvider = ({children}) =>{
    const [user,setUser] = useState(() => {
        const saved = localStorage.getItem("userProfile")
        return saved ? JSON.parse(saved) : defaultUser;
    });

    const updateUser = (newData) => {
        const updated ={...user, ...newData}
        setUser(updated)
        localStorage.setItem("userProfile",JSON.stringify(updated))
    };
    
    return(
        <UserContext.Provider value={{user, updateUser}}>
            {children}
        </UserContext.Provider>
    )
}