import React from "react";
import { IoSearchSharp } from "react-icons/io5"
import { IoMdNotifications } from "react-icons/io";
import { MdOutlineMessage } from "react-icons/md";
import { useLocation } from "react-router-dom";

const pageConfig = {
    '/dashboard': {label: 'Dashboard'},
    '/project': {label: 'Project'},
    '/analytics': {label:'Analytics'},
    '/mytask': {label:'Task'},
    '/calender': {label:'Calender'}
}

const Navbar = () => {
    const location = useLocation();

    const getCurrentPage = () => {
        if(location.pathname.startsWith('/project')){
            return pageConfig['/project']
        };
        if(location.pathname.startsWith('/analytics')){
            return pageConfig['/analytics']
        };
        if(location.pathname.startsWith('/mytask')){
            return pageConfig['/mytask']
        };
        if(location.pathname.startsWith('/calender')){
            return pageConfig['/calender']
        };
        return {label:'Dashboard'}
    }

    const currentPage = getCurrentPage();

    return (
        <nav className="flex h-[60px] bg-[var(--bg-side)] border-b border-[var(--border-color)] pr-[20px]">
            <div className="flex items-center gap-[5px] ml-[30px]">
                <span className="text-[15px] text-[#969696]">Pages</span>
                <span className="text-[15px] text-[#969696]">/</span>
                <span className="text-[15px] leading-none">{currentPage.label}</span>
            </div>
            <div className="flex gap-[15px] items-center ml-auto">
                <div className="rounded-[6px] relative flex items-center">
                    <IoSearchSharp 
                      className="absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
                    />
                    <input 
                      type="text" 
                      placeholder="Search"
                      className="bg-transparent border border-[var(--border-color)] rounded-[5px] w-[300px] h-[30px] pl-[12px] pr-[40px] outline-none"
                    />
                </div>
                
                <div className="w-[35px] h-[35px] border border-[var(--border-color)] rounded-full flex items-center justify-center cursor-pointer text-[20px] text-gray-500">
                    <IoMdNotifications/>
                </div>
                <div className="w-[35px] h-[35px] border border-[var(--border-color)] rounded-full flex items-center justify-center cursor-pointer text-[20px] text-gray-500">
                    <MdOutlineMessage />
                </div>
            </div>
        </nav>
    )
}

export default Navbar