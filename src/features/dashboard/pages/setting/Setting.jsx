import React, { useContext, useState } from "react"; 
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import frame10 from '@/assets/frame10.png' 
import frame11 from '@/assets/frame11.png' 
import { ThemeContext } from "../../context/ThemeContext";
import "../../styles/setting.css"

const Setting = () => {

    const {mode, setMode} = useContext(ThemeContext)
    const [open, setOpen] = useState(false)

    const toggleSetting = () => {
        setOpen(!open)
    }

    return(
        <div className="setting-page">
            <div className="setting-menu">
                <h2>Setting</h2>
                <div className={`setting-fitur ${open ? "open" :"" }`}>
                    <div className="setting-header">
                        <label>Theme</label>
                        <div className="arrow-icon" onClick={toggleSetting}>
                            {open ?  <IoIosArrowUp/> : <IoIosArrowDown/>}
                        </div> 
                    </div>
                 {open && (
                    <div className="setting-content">
                        <div className="theme-options">
                            <div className={`night-mode ${mode === "night" ? "active" : ""}`}>
                                <div className="card-top">
                                    <img src={frame11} alt="night" />
                                </div>
                                <div className="card-bottom"  onClick={() => setMode("night")}>
                                    <div className="circle">
                                        <div className={`circle-inner ${mode === "night" ? "active" : ""}`}></div>
                                    </div>
                                    <p>Night Mode</p>
                                </div>
                            </div>
                            <div className={`light-mode ${mode === "light" ? "active" : ""}`}> 
                                <div className="card-top">
                                    <img src={frame10} alt="light" />
                                </div>
                                <div className="card-bottom" onClick={() => setMode("light")}>
                                    <div className="circle">
                                        <div className={`circle-inner ${mode === "light" ? "active" : ""}`}></div>
                                    </div>
                                    <p>Light Mode</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}   
                </div>
            </div>
        </div>
    )
}

export default Setting