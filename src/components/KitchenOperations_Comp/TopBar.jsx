import React from "react";

export default function TopBar({ dateOpen, dateLabel, setDateOpen, pickQuickDate }) {
    return (
        <div className="mb-3 flex items-center justify-between bg-white p-5 rounded-xl shadow-xl">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Kitchen Operations</h2>
                <p className="text-gray-400 mb-10">Track Hygiene, checklists and daily kitchen updates</p>

                <label className="text-gray-800 mr-2">Select Date Range:</label>

                <div className="relative inline-block mb-5">
                    <button
                        type="button"
                        onClick={() => setDateOpen((o) => !o)}
                        className="px-3 py-1 border rounded bg-white text-slate-800 flex items-center gap-2"
                        aria-haspopup="listbox"
                        aria-expanded={dateOpen}
                    >
                        {dateLabel}
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${dateOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
                        </svg>
                    </button>

                    {dateOpen && (
                        <ul role="listbox" className="absolute z-10 mt-1 w-44 rounded-md border border-gray-200 bg-white shadow focus:outline-none">
                            <li role="option" tabIndex={0} onClick={() => pickQuickDate("today")} className="px-3 py-2 hover:bg-gray-50 cursor-pointer">Today</li>
                            <li role="option" tabIndex={0} onClick={() => pickQuickDate("yesterday")} className="px-3 py-2 hover:bg-gray-50 cursor-pointer">Yesterday</li>
                            <li role="option" tabIndex={0} onClick={() => pickQuickDate("daybefore")} className="px-3 py-2 hover:bg-gray-50 cursor-pointer">Day before yesterday</li>
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}
