import type { Description } from "./types";

export function getDescriptionText(description?: Description): string {
    if(!description) return "説明文はありません";
    if(typeof description === "string") return description;
    return description.value;
}