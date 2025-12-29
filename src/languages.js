import { fromLatin } from "./convert.js";

export default {
	en: (name) => name,
	ru: (name) => fromLatin(name, "ru"),
	ar: (name) => fromLatin(name, "ar"),
	hi: (name) => fromLatin(name, "hi"),
	bn: (name) => fromLatin(name, "bn"),
	ja: (name) => fromLatin(name, "ja"),
	ko: (name) => fromLatin(name, "ko"),
	zh: (name) => fromLatin(name, "zh"),
};
