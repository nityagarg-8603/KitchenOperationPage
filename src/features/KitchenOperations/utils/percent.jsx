export function percentDone(items) {
    if (!items?.length) return 0;
    const done = items.filter((i) => i.checked).length;
    return Math.round((done / items.length) * 100);
}
