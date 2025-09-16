import { useMemo, useCallback, useState } from "react";
import { percentDone } from "../utils/percent";
import { formatNow } from "../utils/Date";

export function useChecklist(initial) {
    const [items, setItems] = useState(initial);

    const pct = useMemo(() => percentDone(items), [items]);

    const toggle = useCallback((id) => {
        setItems((prev) =>
            prev.map((i) =>
                i.id === id
                    ? { ...i, checked: !i.checked, value: !i.checked ? formatNow() : undefined }
                    : i
            )
        );
    }, []);

    const addItem = useCallback((label) => {
        const note = label.trim();
        if (!note) return;
        setItems((prev) => {
            const nextId = (prev.at(-1)?.id ?? 0) + 1;
            return [...prev, { id: nextId, label: note, checked: false }];
        });
    }, []);

    return { items, setItems, pct, toggle, addItem };
}
