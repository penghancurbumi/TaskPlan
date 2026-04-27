import React from "react";


const Dashboard = () => {
    return(
        <div className="flex flex-col">
            <div className="ml-[30px] mr-[30px]">
            <span className="text-[var(--text-primary)] text-[20px] block mt-[20px] mb-[15px]">Welcome Back, Reza</span>
            <div className="grid grid-cols-4 gap-[20px]">
                <div className="h-[120px] border border-[var(--border-color)] flex justify-center items-center rounded-[5px] "></div>
                    <div className="h-[120px] border border-[var(--border-color)] flex justify-center items-center rounded-[5px]"></div>
                    <div className="h-[120px] border border-[var(--border-color)] flex justify-center items-center rounded-[5px]"></div>
                    <div className="h-[120px] border border-[var(--border-color)] flex justify-center items-center rounded-[5px]"></div>
                    <div className="h-[350px] col-span-3 border border-[var(--border-color)] flex justify-center items-center rounded-[5px]"></div> 
                    <div className="h-[350px] col-span-1 border border-[var(--border-color)] flex justify-center items-center rounded-[5px]"></div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard