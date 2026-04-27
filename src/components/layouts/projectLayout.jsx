import { Outlet, NavLink } from "react-router-dom";
import Modal from "../ui/modal";
import { Icon } from "@iconify/react";
import { useState } from "react";

const ProjectLayout = () => {

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [project, setProject] = useState([]);
    const [loading, setLoading] = useState(true)

    const navLinks = [
        {to:"all", icon:"material-symbols:select-all-sharp", label:"All"},
        {to:"active", icon:"mdi:lightning-bolt", label:"Active"},
        {to:"inactive", icon:"material-symbols:tab-close-inactive", label:"Inactive"},
        {to:"archived", icon:"material-symbols:box-outline", label:"archived"}
    ];
    
    return(
        <div className="flex flex-col overflow-hidden">
            <div className="flex flex-col flex-1 mx-[30px] min-h-0">
                <span className="text-[var(--text-primary)] text-[30px] block mt-[30px] mb-[15px]">
                    Project
                </span>
                   <div className="flex items-center justify-between">
                        <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[8px] px-[12px] border border-[#282828] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]">
                            {navLinks.map(({ to, icon, label }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    style={{textDecoration:"none", color:"inherit"}}
                                    className={({ isActive }) =>
                                        `w-[100px] h-[30px] rounded-[6px] flex items-center justify-center gap-[10px] cursor-pointer 
                                        whitespace-nowrap text-[13px] transition-all no-underline
                                        ${isActive
                                            ? "bg-[#2e2e2e] !text-white font-medium"
                                            : "bg-transparent text-[#383838] hover:text-white"
                                        }`
                                    }
                                >  
                                    <Icon icon={icon} width={20} height={20}/>
                                    {label}
                                </NavLink>
                            ))}
                        </div>

                        {/* Filter + Create Task di kanan */}
                        <div className="flex items-center gap-[8px] ml-auto">
                            <div className="relative">
                                <div onClick={()=> setIsFilterOpen(prev =>!prev)} 
                                    className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] px-[12px] gap-[6px] text-[13px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] border border-[#282828] hover:bg-[#2e2e2e] transition-all cursor-pointer">
                                    <Icon icon="rivet-icons:filter" width={12} height={12}/>
                                    <span>Filter</span>
                                </div>

                                <Modal
                                    isOpen={isFilterOpen}
                                    onCLose={()=> setIsFilterOpen(false)}
                                />
                            </div>

                            <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[6px] px-[12px] text-[13px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] border border-[#282828] hover:bg-[#2e2e2e] transition-all cursor-pointer">
                                <span>+</span>
                                <span>Create Project</span>
                            </div>
                        </div>
                    </div>
                <div className="flex-1 overflow-auto">
                    <Outlet/>
                </div>    
            </div>
        </div>
    )
};

export default ProjectLayout