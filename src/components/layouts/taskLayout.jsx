import { Outlet, NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";

const MyTaskProject = () => {

    const navLinks = [
        { to: "board", icon:"fluent:board-16-regular", label: "Board" },
        { to: "list", icon:"material-symbols-light:list-alt-outline-rounded", label: "List" },
        { to: "timeline", icon:"material-symbols:timeline", label: "Timeline" },
        { to: "duetask", icon:"material-symbols:task-outline", label: "Due Task" },
    ];

    return (
        <div className="flex flex-col overflow-hidden">
            <div className="ml-[30px] mr-[30px]">
                <span className="text-[var(--text-primary)] text-[30px] block mt-[30px] mb-[15px]">
                    My Task
                </span>
                <div className="flex items-center justify-between">
                    <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[8px] 
                    p-[5px] border border-[#2e2e2e] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]">
                        {navLinks.map(({ to, icon, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) =>
                                    `w-[100px] h-[30px] rounded-[6px] flex items-center justify-center gap-[10px] cursor-pointer 
                                    whitespace-nowrap text-[13px] transition-all no-underline text-inherit
                                    ${isActive
                                        ? "bg-[#2e2e2e] text-white font-medium shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]"
                                        : "bg-transparent text-[#969696] hover:text-white hover:bg-[#2e2e2e]"
                                    }`
                                }
                            >  
                                <Icon icon={icon} width={20} height={20}></Icon>
                                {label}
                            </NavLink>
                        ))}
                    </div>

                    <div className="flex items-center gap-[8px] ml-auto">
                        <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[6px] px-[12px] text-[13px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] border border-[#282828] hover:bg-[#2e2e2e] transition-all cursor-pointer">
                            <span>+</span>
                            <span>Create Task</span>
                        </div>
                        
                        <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[6px] px-[12px] text-[13px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] border border-[#282828] hover:bg-[#2e2e2e] transition-all cursor-pointer">
                            <Icon icon="rivet-icons:filter" width={12} height={12}/>
                            <span>Filter</span>
                        </div>

                        <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[6px] px-[12px] text-[13px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] border border-[#282828] hover:bg-[#2e2e2e] transition-all cursor-pointer">
                            <Icon icon="fluent:arrow-sort-20-filled" width={20} height={20}/>
                            <span>Sort</span>
                        </div>

                        <div className="bg-[#1a1a1a] h-[40px] flex items-center rounded-[8px] gap-[6px] px-[12px] text-[13px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] border border-[#282828] hover:bg-[#2e2e2e] transition-all cursor-pointer">
                            <Icon icon="ant-design:more-outlined" width={20} height={20}/>
                        </div>
                    </div>
                </div>

                {/* Konten Board/List/dll tampil di sini */}
                <Outlet />
            </div>
        </div>
    );
};

export default MyTaskProject;