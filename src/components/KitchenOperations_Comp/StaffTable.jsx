export default function StaffTable({ staff }) {
    return (
        <div className="my-6 rounded-xl shadow-xl border border-gray-200 bg-white">
            <div className="rounded-t-xl bg-red-100 border-b border-gray-200 px-5 py-3">
                <h3 className="font-bold text-center text-[20px] text-red-500">Staff Scheduling</h3>
            </div>
            <div className="p-0">
                <table className="w-full text-center">
                    <thead>
                        <tr className="text-gray-700 bg-red-50 p-1 border-b border-gray-200">
                            <th className="py-2">Staff Name</th>
                            <th className="py-2">Role</th>
                            <th className="py-2">Staff Timing</th>
                            <th className="py-2">Status</th>
                            <th className="py-2">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {staff.map((m) => (
                            <tr key={m.id} className="border-b border-gray-200 last:border-b-0">
                                <td className="py-2 flex items-center gap-6">
                                    <img src={m.image} alt="" className="w-8 h-8 rounded-full ml-2 p-1" />
                                    {m.name}
                                </td>
                                <td className="py-2">{m.role}</td>
                                <td className="py-2">09:30am-05:30pm</td>
                                <td className="py-2">
                                    <span className={`px-2 py-1 rounded text-sm ${m.status === "Present" ? "bg-lime-100 text-lime-800" : "bg-orange-100 text-orange-600"}`}>{m.status}</span>
                                </td>
                                <td className="py-2">
                                    <button className="bg-teal-600 text-white px-3 py-1 rounded font-medium mr-2">Assign</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
