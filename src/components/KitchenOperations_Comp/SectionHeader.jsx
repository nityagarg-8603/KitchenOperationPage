export default function SectionHeader({ title }) {
    return (
        <div className="rounded-t-xl border-b border-gray-200 px-5 py-3">
            <h3 className="font-semibold text-[18px] text-slate-800">{title}</h3>
        </div>
    );
}
