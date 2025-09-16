import React, { useCallback, useState } from "react";
import StaffTable from "../components/KitchenOperations_Comp/StaffTable";
import LogIssues from "../components/KitchenOperations_Comp/LogIssues";
import LoggedIssuesTable from "../components/KitchenOperations_Comp/LoggedIssueTable";
import uploadImage from "../assets/image81.png";
import { staffList, initialHygiene, initialInventory, initialIssues } from "../features/KitchenOperations/dummy_data/Datas";
import { useChecklist } from "../features/KitchenOperations/hooks/useChecklist";
import { usePhotoPicker } from "../features/KitchenOperations/hooks/usePhotoPicker";
import { useQuickDateMenu } from "../features/KitchenOperations/hooks/useDateRange";
import ChecklistCard from "../components/KitchenOperations_Comp/ChecklistCard";

export default function KitchenOperations() {
  // Hygiene and Inventory checklists
  const hygieneCk = useChecklist(initialHygiene);
  const inventoryCk = useChecklist(initialInventory);
  const [inventoryNote, setInventoryNote] = useState("");

  // Issues: text + photo picker
  const { photoFile, photoSrc, onPickPhoto, clearPhoto } = usePhotoPicker(uploadImage);
  const [issueText, setIssueText] = useState("");

  // Date quick select
  const { dateOpen, setDateOpen, dateLabel, pickQuickDate } = useQuickDateMenu();

  const onLogIssue = useCallback(() => {
    setIssueText("");
    clearPhoto();
  }, [clearPhoto]);

  return (
    <div className="px-8 py-4 w-full max-w-[1100px] mx-auto">
      {/* Top bar */}
      <div className="mb-3 flex items-center justify-between bg-white p-5 rounded-xl shadow-xl">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Kitchen Operations</h2>
          <p className="text-gray-400 mb-10">Track Hygiene, checklists and daily kitchen updates</p>
          <label className="text-gray-800 mr-2 ">Select Date Range:</label>

          <div className="relative inline-block mb-5">
            <button
              type="button"
              onClick={() => setDateOpen((o) => !o)}
              className="px-3 py-1 border rounded bg-white text-slate-800 flex items-center gap-2"
              aria-haspopup="listbox"
              aria-expanded={dateOpen}
            >
              {dateLabel}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform ${dateOpen ? "rotate-180" : ""}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {dateOpen && (
              <ul
                role="listbox"
                className="absolute z-10 mt-1 w-44 rounded-md border border-gray-200 bg-white shadow focus:outline-none"
              >
                <li role="option" tabIndex={0} onClick={() => pickQuickDate("today")} className="px-3 py-2 hover:bg-gray-50 cursor-pointer">
                  Today
                </li>
                <li role="option" tabIndex={0} onClick={() => pickQuickDate("yesterday")} className="px-3 py-2 hover:bg-gray-50 cursor-pointer">
                  Yesterday
                </li>
                <li role="option" tabIndex={0} onClick={() => pickQuickDate("daybefore")} className="px-3 py-2 hover:bg-gray-50 cursor-pointer">
                  Day before yesterday
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Hygiene checklist*/}
      <div className="grid grid-cols-2 gap-6">
        <ChecklistCard
          title="Daily Hygiene and Operations checklist"
          items={hygieneCk.items}
          progress={hygieneCk.pct}
          onToggle={hygieneCk.toggle}
          footerSlot={
            <button className="mt-2 w-full bg-red-500 text-white py-2 rounded-xl font-medium border border-red-300">
              Fresh Foods not verified
            </button>
          }
        />
        {/* Inventory Checklist */}
        <ChecklistCard
          title="Inventory & Vendor Checklist"
          items={inventoryCk.items}
          progress={inventoryCk.pct}
          onToggle={inventoryCk.toggle}
          footerSlot={
            <div className="mt-2">
              <div className="relative">
                <input
                  type="text"
                  value={inventoryNote}
                  onChange={(e) => setInventoryNote(e.target.value)}
                  placeholder="Add delivery remarks....."
                  aria-label="Inventory note"
                  className="w-full pr-36 pl-3 py-2 border rounded-md focus:outline-none focus:bg-gray-50"
                />
                <button
                  onClick={() => {
                    inventoryCk.addItem(inventoryNote);
                    setInventoryNote("");
                  }}
                  disabled={!inventoryNote.trim()}
                  className="absolute inset-y-0 right-0 my-1 mr-1 px-4 bg-red-500 text-white rounded-md font-medium"
                >
                  Record Remarks
                </button>
              </div>
            </div>
          }
        />
      </div>

      {/* Staff and issues sections */}
      <StaffTable staff={staffList} />

      <LogIssues
        issueText={issueText}
        setIssueText={setIssueText}
        photoSrc={photoSrc}
        onPickPhoto={onPickPhoto}
        clearPhoto={clearPhoto}
        onLogIssue={onLogIssue}
      />

      <LoggedIssuesTable rows={initialIssues} />
    </div>
  );
}
