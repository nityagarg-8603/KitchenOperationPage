import { CheckCircleIcon, ClockIcon } from "@heroicons/react/24/solid";
import SectionHeader from "./SectionHeader";
import ProgressBar from "./ProgressBar";

export default function ChecklistList({
    title,
    items = [],
    progress = 0,
    onToggle,
    footerSlot = null,
}) {
    return (
        <div className="rounded-xl shadow border border-gray-200 bg-white shadow-xl">
            <SectionHeader title={title} />
            <div className="p-6">
                <ProgressBar value={progress} />
                <div className="space-y-8">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg bg-white shadow-sm mt-3"
                        >
                            <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() => onToggle?.(item.id)}
                                className="mt-1 w-5 h-5 accent-lime-600 cursor-pointer"
                                aria-checked={item.checked}
                            />
                            <div className="flex flex-1 items-center gap-2">
                                <div className="text-slate-800">{item.label}</div>
                                <span className="ms-auto text-xs text-gray-500">{item.value ?? ""}</span>
                            </div>
                            {item.checked ? (
                                <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                            ) : (
                                <ClockIcon className="w-5 h-5 text-gray-500" />
                            )}
                        </div>
                    ))}

                    {footerSlot}
                </div>
            </div>
        </div>
    );
}
