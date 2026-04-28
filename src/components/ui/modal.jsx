import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { DateInput } from "./dateInput";

const tagOptions = ["website", "UI/UX", "marketing", "Portofolio", "Marketing", "Manajemen"];

const Modal = ({ isOpen, onCLose }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedTags, setSelectedTags] = useState([]);

    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
     
    if (!isOpen) return null;

    const toggleTags = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    const resetTags = () => setSelectedTags([]);
    
    const resetDate = () => {
        setFromDate("")
        setToDate("")
    };

    return (
        <div className="absolute top-[50px] right-[5px] z-50 w-[250px]">
            <div className="bg-[#1a1a1a] border border-[#282828] rounded-[12px] overflow-hidden p-[12px] w-full">
                <div className="flex flex-col gap-[10px]">
                    <div className="flex flex-col">
                        <div className="flex justify-end">
                            <Icon
                                icon="gridicons:cross"
                                height={15} width={15}
                                onClick={onCLose}
                                className="text-[#7E7E7E] cursor-pointer"
                            />
                        </div>
                        <span className="text-[15px] text-white font-bold">Filter</span>
                    </div>

                    {/* Date Range */}
                    <div className="w-full">
                        <div className="flex flex-row justify-between mb-[5px]">
                            <span className="text-[10px] text-[#7E7E7E]">Date Range</span>
                            <span className="text-[10px] text-[#7E7E7E] cursor-pointer">Reset</span>
                        </div>
                        <div className="flex flex-row gap-[5px] w-full">
                            <div className="flex flex-col gap-[5px] flex-1 min-w-0">
                                <DateInput
                                    label="From:"
                                    value={fromDate}
                                    onChange={(date) => setFromDate(date)}                                    
                                />
                            </div>
                            <div className="flex flex-col gap-[5px] flex-1 min-w-0">
                                <DateInput
                                    label="To:"
                                    value={toDate}
                                    onChange={(date) => setToDate(date)}
                                />
                            </div>   
                        </div>
                    </div>

                    {/* Keyword */}
                    <div className="flex flex-col gap-[5px]">
                        <div className="flex flex-row justify-between">
                            <span className="text-[10px] text-[#7E7E7E]">Keyword</span>
                            <span className="text-[10px] text-[#7E7E7E]">Reset</span>
                        </div>
                        <div className="flex items-center w-full gap-[5px] bg-[#1a1a1a] border border-[#282828] rounded-[5px] px-[8px]">
                            <Icon icon="rivet-icons:magnifying-glass" width={10} height={10} />
                            <input
                                type="text"
                                placeholder="Search"
                                className="w-full bg-transparent border-none outline-none py-[6px] text-[10px] text-[#FFFFFF]"
                            />
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-col gap-[5px]">
                        <div className="flex flex-row justify-between">
                            <span className="text-[10px] text-[#7E7E7E]">Tags</span>
                            <span className="text-[10px] text-[#7E7E7E] cursor-pointer" onClick={resetTags}>Reset</span>
                        </div>

                        <div
                            className="flex items-center justify-between w-full bg-[#1a1a1a] border border-[#282828] rounded-[5px] px-[5px] py-[8px] cursor-pointer"
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                            <span className="text-[10px] text-[#7E7E7E]">
                                {selectedTags.length > 0 ? selectedTags.join(", ") : "Select tags..."}
                            </span>
                            <Icon icon="gridicons:chevron-down" width={10} height={10} />
                        </div>

                        {isDropdownOpen && (
                            <div className="flex flex-col bg-[#1a1a1a] border border-[#282828] rounded-[5px] overflow-hidden">
                                {tagOptions.map(tag => (
                                    <div
                                        key={tag}
                                        className={`px-[8px] py-[5px] text-[10px] cursor-pointer hover:bg-[#282828] ${
                                            selectedTags.includes(tag) ? "text-white" : "text-[#7E7E7E]"
                                        }`}
                                        onClick={() => toggleTags(tag)}
                                    >
                                        {selectedTags.includes(tag) ? "✓ " : ""}{tag}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-row justify-between">
                        <div className="text-center px-[10px] py-[5px] text-[10px] bg-[#DED6D6] text-[#464646] rounded-[3px] cursor-pointer">Reset</div>
                        <div className="text-center px-[12px] py-[5px] text-[10px] bg-[#FFFFFF] text-[#000000] rounded-[3px] cursor-pointer">Apply</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;