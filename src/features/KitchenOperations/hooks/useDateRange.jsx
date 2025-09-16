import { useState, useCallback } from "react";

export function useQuickDateMenu() {
    const [dateOpen, setDateOpen] = useState(false);
    const [dateLabel, setDateLabel] = useState("Select");

    const pickQuickDate = useCallback((which) => {
        const now = new Date();
        if (which === "yesterday") now.setDate(now.getDate() - 1);
        if (which === "daybefore") now.setDate(now.getDate() - 2);
        const dd = String(now.getDate()).padStart(2, "0");
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const yyyy = now.getFullYear();
        setDateLabel(`${dd}-${mm}-${yyyy}`);
        setDateOpen(false);
    }, []);

    return { dateOpen, setDateOpen, dateLabel, pickQuickDate };
}
