export default function LogIssues({
    issueText,
    setIssueText,
    photoSrc,
    onPickPhoto,
    clearPhoto,
    onLogIssue,
}) {
    return (
        <div className="my-6 rounded-xl shadow-xl border border-gray-200 bg-white">
            <div className="rounded-t-xl bg-red-100 border-b border-gray-200 px-5 py-3">
                <h3 className="font-bold text-[20px] text-center text-red-500">Log Issues</h3>
            </div>

            <div className="p-6 grid grid-cols-2 gap-6">
                {/* Left column: textarea + actions */}
                <div className="flex flex-col">


                    <textarea
                        id="issue-text"
                        value={issueText}
                        onChange={(e) => setIssueText(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-3 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-orange-300 bg-white"
                        placeholder="Describe the issue in detail..."
                        aria-label="Issue details"
                    />

                    <div className="mt-3 flex items-center gap-3">
                        <button
                            onClick={onLogIssue}
                            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold shadow-sm disabled:opacity-60"
                            disabled={!issueText.trim()}
                        >
                            Log Issue
                        </button>
                        <button
                            type="button"
                            onClick={() => setIssueText("")}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg bg-white hover:bg-gray-50"
                        >
                            Clear
                        </button>
                    </div>
                </div>

                {/* Right column: upload card */}
                <div className="flex items-start justify-center">
                    <div className="w-60 border border-gray-200 rounded-xl bg-gray-50 p-4 shadow-sm">
                        <div className="mb-2 text-center font-semibold text-slate-700">
                            Upload Photo
                        </div>

                        {/* Preview box (square) */}
                        <div className="w-full aspect-square overflow-hidden rounded-lg border border-gray-300 bg-white">
                            <img
                                src={photoSrc}
                                alt="Issue photo preview"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Hidden file input */}
                        <input
                            id="issue-photo"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={onPickPhoto}
                        />

                        {/* Upload row: Choose + Clear */}
                        <div className="mt-3 flex items-center gap-2">
                            <label
                                htmlFor="issue-photo"
                                className="flex-1 text-center cursor-pointer px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 hover:bg-gray-100"
                            >
                                Choose
                            </label>
                            <button
                                type="button"
                                onClick={clearPhoto}
                                className="px-3 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300"
                            >
                                Clear
                            </button>
                        </div>

                        {/* Controls row: + and – buttons */}
                        <div className="mt-2 flex justify-center gap-2">
                            <label
                                htmlFor="issue-photo"
                                className="w-8 h-8 rounded-md bg-orange-500 hover:bg-orange-600 text-white text-lg leading-none flex items-center justify-center cursor-pointer"
                                aria-label="Add another photo"
                            >
                                +
                            </label>
                            <button
                                type="button"
                                className="w-8 h-8 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-700 text-lg leading-none"
                                onClick={clearPhoto}
                                aria-label="Remove photo"
                            >
                                –
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
