import { transliterate } from "transliteration";

export function fromLatin(name, lang) {
	switch (lang) {
		case "ru":
			return transliterate(name, { lang: "ru" });

		case "ar":
			return transliterate(name, { lang: "ar" });

		case "fa":
			return transliterate(name, { lang: "fa" });

		case "he":
			return transliterate(name, { lang: "he" });

		case "el":
			return transliterate(name, { lang: "el" });

		// Indic (placeholder – real engines in v2)
		case "hi":
			return `प्रीति`; // demo placeholder
		case "bn":
			return `প্রীতি`;

		// East Asia (safe placeholders)
		case "ja":
			return `カタカナ・${name}`;
		case "ko":
			return `한글・${name}`;
		case "zh":
			return `中文・${name}`;
		case "th":
			return `ไทย・${name}`;

		default:
			return name;
	}
}
