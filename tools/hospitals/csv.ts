export const parseCsv = (text: string): string[][] => {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < text.length; i += 1) {
        const char = text.charAt(i);
        if (quoted) {
            if (char === '"' && text[i + 1] === '"') {
                field += '"';
                i += 1;
            } else if (char === '"') quoted = false;
            else field += char;
        } else if (char === '"') quoted = true;
        else if (char === ",") {
            row.push(field);
            field = "";
        } else if (char === "\n" || char === "\r") {
            if (char === "\r" && text[i + 1] === "\n") i += 1;
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
        } else field += char;
    }
    if (field !== "" || row.length > 0) {
        row.push(field);
        rows.push(row);
    }
    return rows;
};

export const csvRecords = (text: string): Record<string, string>[] => {
    const [header, ...rows] = parseCsv(text);
    if (!header) return [];
    return rows
        .filter((cells) => cells.some((cell) => cell !== ""))
        .map((cells) =>
            Object.fromEntries(header.map((name, i) => [name, cells[i] ?? ""])),
        );
};
