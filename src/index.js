import { detectScript } from "./detectScript.js";
import { toLatin } from "./normalize.js";
import languages from "./languages.js";

function writeName(name, targetLang = "en") {
	if (!name || typeof name !== "string") {
		throw new Error("Name must be a non-empty string");
	}

	// Step 1: detect input script
	const sourceLang = detectScript(name);

	// Step 2: normalize everything to Latin
	const latinName = sourceLang === "en" ? name : toLatin(name);

	// Step 3: convert Latin → target language
	const formatter = languages[targetLang];
	return formatter ? formatter(latinName) : latinName;
}

export default writeName;
