export default function LoggedIssuesTable({ rows }) {
    return (
        <div className="my-6 rounded-xl shadow-xl border border-gray-200 bg-white">
            <div className="rounded-t-xl bg-red-100 border-b border-gray-200 px-5 py-3">
                <h3 className="font-bold text-[20px] text-center text-red-500">Logged Issues</h3>
            </div>
            <div className="p-1">
                <table className="w-full text-center">
                    <thead>
                        <tr className="text-gray-700 border-b-2 p-2 border-gray-200">
                            <th className="py-2">Issue ID</th>
                            <th className="py-2">Category</th>
                            <th className="py-2">Details</th>
                            <th className="py-2">Timestamp</th>
                            <th className="py-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.id}>
                                <td className="py-2">{row.id}</td>
                                <td className="py-2">{row.category}</td>
                                <td className="py-2">{row.details}</td>
                                <td className="py-2">{row.timestamp}</td>
                                <td className="py-2">
                                    <span className={`px-2 py-1 rounded text-sm ${row.status === "Resolved" ? "bg-lime-100 text-lime-800" : "bg-orange-100 text-orange-600"}`}>{row.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
