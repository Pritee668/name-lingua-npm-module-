export function detectScript(text) {
	if (/[\u0900-\u097F]/.test(text)) return "hi"; // Devanagari
	if (/[\u0400-\u04FF]/.test(text)) return "ru"; // Cyrillic
	if (/[\u0600-\u06FF]/.test(text)) return "ar"; // Arabic
	if (/[\u4E00-\u9FFF]/.test(text)) return "zh"; // Chinese
	if (/[\u3040-\u30FF]/.test(text)) return "ja"; // Japanese
	if (/[\uAC00-\uD7AF]/.test(text)) return "ko"; // Korean
	return "en"; // Latin default
}
