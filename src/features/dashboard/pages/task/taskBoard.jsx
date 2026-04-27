import React from "react";
import { Icon } from "@iconify/react";

const TaskBoard = () =>{
    return(
        <div className="grid grid-cols-4 grid-rows-1 gap-[20px] mt-[20px]">
            <div className="flex flex-col bg-[#1a1a1a] h-[400px] p-[12px] rounded-[5px] border border-[#282828] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]">
                <div className="flex items-center justify-between mb-[10px]">
                    <div className="flex items-center gap-[8px]">
                        <div className="bg-[#036bfc] h-[18px] w-[4px] rounded-[5px]"></div>
                        <span className="text-[var(--text-primary)] text-[14px]">To Do</span>
                    </div>

                    <div className="flex items-center gap-[5px]">
                        <Icon icon="ic:baseline-plus" width={20} height={20}/>
                        <Icon icon="ant-design:more-outlined" width={20} height={20}/>
                    </div>
                </div>
                <div className="mt-auto w-full flex items-center gap-[6px] text-[12px] bg-[#11111] cursor-pointer">
                    <Icon icon="ic:baseline-plus" width={16} height={16}/>
                    <span className="text-[var(--text-primary)]">Add New</span>
               </div>
            </div>

            <div className="flex flex-col bg-[#1a1a1a] h-[400px] p-[12px] rounded-[5px] border border-[#282828] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]">
                <div className="flex items-center justify-between mb-[10px]">
                    <div className="flex items-center gap-[8px]">
                        <div className="bg-[#ebb609] h-[18px] w-[4px] rounded-[5px]"></div>
                        <span className="text-[var(--text-primary)] text-[14px]">In Progress</span>
                    </div>
                    <div className="flex items-center gap-[5px]">
                        <Icon icon="ic:baseline-plus" width={20} height={20}/>
                        <Icon icon="ant-design:more-outlined" width={20} height={20}/>
                    </div> 
                </div>
                <div className="mt-auto w-full flex items-center gap-[6px] text-[12px] bg-[#11111] cursor-pointer">
                    <Icon icon="ic:baseline-plus" width={16} height={16}/>
                    <span className="text-[var(--text-primary)]">Add New</span>
               </div>
            </div>

            <div className="flex flex-col bg-[#1a1a1a] h-[400px] p-[12px] rounded-[5px] border border-[#282828] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]">
                <div className="flex items-center justify-between mb-[10px]">
                    <div className="flex items-center gap-[8px]">
                        <div className="bg-[#9e5dff] h-[18px] w-[4px] rounded-[5px]"></div>
                        <span className="text-[var(--text-primaty)] text-[14px]">In Review</span>
                    </div>
                    <div className="flex items-center gap-[5px]">
                        <Icon icon="ic:baseline-plus" width={20} height={20}/>
                        <Icon icon="ant-design:more-outlined" width={20} height={20}/>    
                    </div>
                </div>
                <div className="mt-auto w-full flex items-center gap-[6px] text-[12px] bg-[#11111] cursor-pointer">
                    <Icon icon="ic:baseline-plus" width={16} height={16}/>
                    <span className="text-[var(--text-primary)]">Add New</span>
               </div>
            </div>

            <div className="flex flex-col bg-[#1a1a1a] h-[400px] p-[12px] rounded-[5px] border border-[#282828] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)]">
               <div className="flex items-center justify-between mb-[15px]">
                    <div className="flex items-center gap-[8px]">
                        <div className="bg-[#68fc5f] h-[18px] w-[4px] rounded-[5px]"></div>
                        <span className="text-[var(--text-primary)] text-[14px]">Done</span>
                    </div>

                    <div className="flex items-center gap-[5px]">
                        <Icon icon="ic:baseline-plus" width={20} height={20}/>
                        <Icon icon="ant-design:more-outlined" width={20} height={20}/>
                    </div>
               </div>

               <div className="mt-auto w-full flex items-center gap-[6px] text-[12px] bg-[#11111] cursor-pointer">
                    <Icon icon="ic:baseline-plus" width={16} height={16}/>
                    <span className="text-[var(--text-primary)]">Add New</span>
               </div>
            </div>
        </div>
    )
}

export default TaskBoard