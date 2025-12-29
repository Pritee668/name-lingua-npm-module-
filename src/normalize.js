import { transliterate } from "transliteration";

export function toLatin(name) {
	return transliterate(name);
}
