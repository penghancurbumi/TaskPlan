"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function DateInput({ label, value, onChange }) {
  return (
    <div className="flex flex-col gap-[5px] flex-1 min-w-0">
      <label className="block text-[10px] text-[#7E7E7E]">{label}</label>
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex items-center gap-2 w-full ps-3 pe-3 py-[5px] bg-[#1a1a1a] border border-[#282828] text-[10px] rounded-[5px] outline-none focus:border-white transition-colors">
            <svg className="w-3 h-3 text-[#7E7E7E] shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"/>
            </svg>
            {value
              ? <span className="text-white">{format(value, "dd/MM/yyyy")}</span>
              : <span className="text-[#7E7E7E]">Select date</span>
            }
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align="start"
          style={{
            background: "#1a1a1a",
            border: "0.5px solid #282828",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <style>{`
            .rdp { --rdp-accent-color: #ffffff; --rdp-background-color: #2a2a2a; color: #e0e0e0; margin: 0; }
            .rdp-months { background: #1a1a1a; }
            .rdp-caption_label { color: #e0e0e0; font-size: 12px; font-weight: 500; }
            .rdp-head_cell { color: #555; font-size: 10px; font-weight: 400; }
            .rdp-day { color: #ccc; font-size: 11px; border-radius: 5px; }
            .rdp-day:hover:not(.rdp-day_selected):not(.rdp-day_outside) { background: #2a2a2a !important; color: #fff; }
            .rdp-day_selected { background: #ffffff !important; color: #111 !important; border-radius: 5px; }
            .rdp-day_today:not(.rdp-day_selected) { color: #888; font-weight: 500; }
            .rdp-day_outside { color: #333 !important; }
            .rdp-nav_button { color: #aaa; border-radius: 5px; }
            .rdp-nav_button:hover { background: #2a2a2a !important; color: #fff; }
          `}</style>
          <Calendar
            mode="single"
            selected={value}
            onSelect={onChange}
            defaultMonth={value}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default DateInput