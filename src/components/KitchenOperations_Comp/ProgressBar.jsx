export default function ProgressBar({ label = "Progress", value }) {
    return (
        <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-500">{label}</span>
                <span className="text-xs text-slate-500">{value}%</span>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-label={`${label} bar`} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full transition-[width] duration-300 ease-out bg-green-500" style={{ width: `${value}%` }} />
            </div>
        </div>
    );
}
