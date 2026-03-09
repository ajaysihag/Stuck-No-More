"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: number | string;
  label: string;
}

interface CustomSelectProps {
  options: SelectOption[];
  value: number | string;
  onChange: (value: number | string) => void;
  placeholder?: string;
  className?: string;
}

export function CustomSelect({
  options,
  value,
  onChange,
  placeholder = "Select...",
  className = "",
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayValue = selectedOption?.label ?? placeholder;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3.5 pr-12 text-[15px] text-left rounded-xl cursor-pointer flex items-center justify-between transition-all duration-200 ${
          isOpen
            ? "bg-white dark:bg-zinc-800 border-2 border-teal-500 shadow-md shadow-teal-500/10 ring-2 ring-teal-500/20"
            : "bg-zinc-50/80 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-600 hover:border-teal-200 dark:hover:border-teal-700 hover:bg-white dark:hover:bg-zinc-800 focus:outline-none focus:border-teal-500 focus:ring-3 focus:ring-teal-500/20 focus:bg-white dark:focus:bg-zinc-800"
        }`}
      >
        <span className={selectedOption ? "text-zinc-900 dark:text-zinc-100 font-medium" : "text-zinc-500 dark:text-zinc-400"}>
          {displayValue}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-teal-500 flex-shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-600 rounded-xl shadow-xl shadow-zinc-300/40 dark:shadow-zinc-900/50 max-h-60 overflow-y-auto scrollbar-dropdown animate-select-dropdown">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left text-[15px] cursor-pointer transition-all duration-150 flex items-center justify-between gap-3 group ${
                  isSelected
                    ? "bg-teal-50/90 dark:bg-teal-900/50 text-teal-800 dark:text-teal-300 font-medium border-l-2 border-teal-500"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-teal-50/50 dark:hover:bg-teal-900/30 hover:text-teal-900 dark:hover:text-teal-200 border-l-2 border-transparent"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected ? (
                  <Check className="w-4 h-4 text-teal-500 flex-shrink-0" strokeWidth={2.5} />
                ) : (
                  <span className="w-4 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
