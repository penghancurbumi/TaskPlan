const DateInput = ({ label, value, onChange }) => {
    return (
        <div className="flex flex-col gap-[5px] flex-1 min-w-0">
            <label className="block text-[10px] text-[#7E7E7E]">{label}</label>
            <div className="relative w-full">
                {/* Icon kalender */}
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg className="w-3 h-3 text-[#7E7E7E]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"/>
                    </svg>
                </div>

                {/* Input */}
                <input
                    type="date"
                    value={value || ""}
                    onChange={(e) => onChange(e.target.value)}
                    className="block w-full ps-8 pe-3 py-[5px] bg-[#1a1a1a] border border-[#282828] text-white text-[10px] rounded-[5px] outline-none focus:border-white placeholder:text-[#7E7E7E] [color-scheme:dark]"
                    placeholder="Select date"
                />
            </div>
        </div>
    );
};

export default DateInput;