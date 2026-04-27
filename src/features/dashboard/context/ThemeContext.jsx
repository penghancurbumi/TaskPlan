 import React, { useEffect, createContext, useState } from "react";

export const ThemeContext = createContext()
 
export const ThemeProvider = ({children}) => {
    const [mode, setMode]= useState(
        localStorage.getItem("theme") || "light"
    )
 
    useEffect(() =>{
        document.body.classList.remove("light", "night")
        document.body.classList.add(mode)
        localStorage.setItem("theme",mode)

    },[mode]) 

  return(
    <ThemeContext.Provider  value={{mode, setMode}}>
        {children}
    </ThemeContext.Provider>
  )

}