# name-lingua

A lightweight and extensible Node.js package to write personal names in multiple languages and scripts using best-effort transliteration.

`name-lingua` is designed for developers who need a **simple, offline, and Unicode-safe solution** for displaying names in different languages—ideal for profiles, forms, demos, and learning projects.

---

## Features

- Supports **30+ global languages**
- Unicode-safe string handling
- Clean and extensible architecture
- Offline & fast (no external APIs)
- Safe fallback for unsupported languages
- Modern **ES Module** package
- Easy to use and well documented

---

## Installation

```bash
npm install name-lingua
```

## Usage

### Basic Example

```js
import writeName from "name-lingua";

console.log(writeName("Pritee", "hi")); // Hindi
console.log(writeName("Pritee", "ru")); // Russian
console.log(writeName("Pritee", "ar")); // Arabic
```

## API Reference

### `writeName(name, languageCode?)`

Converts a given name into the specified language or script.

---

### Parameters

| Parameter      | Type     | Description                               |
| -------------- | -------- | ----------------------------------------- |
| `name`         | `string` | Name to convert (required)                |
| `languageCode` | `string` | ISO-style language code (default: `"en"`) |

---

### Returns

- `string` – Converted name (or original name if unsupported)

---

### Example

```js
writeName("Aman", "bn"); // Bengali
writeName("Rahul", "ta"); // Tamil
writeName("Sita", "gu"); // Gujarati
```

---

---

## Disclaimer (Best-Effort Transliteration)

`name-lingua` uses **best-effort transliteration** to convert names between different scripts.

While the package ensures **consistent and predictable output**, full linguistic accuracy for all language pairs (for example, English → Hindi or English → Chinese) requires advanced, language-specific engines or cloud-based translation services.

Some scripts (such as Japanese, Chinese, and Korean) are currently handled using safe placeholders to guarantee that output always appears in the **requested target language**.

Future versions aim to improve accuracy by integrating specialized transliteration engines.

---

## Why `name-lingua`?

Compared to heavy i18n or translation libraries, `name-lingua` focuses on **one simple goal**:  
**writing personal names in different scripts—quickly and offline.**

### Key Advantages

- Lightweight and easy to integrate
- No external API calls or network dependency
- Predictable output with safe fallbacks
- Simple API tailored specifically for names
- Ideal for demos, profiles, learning projects, and lightweight apps

---

## Quick Comparison

| Feature                     | name-lingua | Full i18n Libraries |
| --------------------------- | ----------- | ------------------- |
| Offline support             | ✅ Yes      | ❌ Often No         |
| Focus on names              | ✅ Yes      | ❌ General purpose  |
| Lightweight                 | ✅ Yes      | ❌ Heavy            |
| Easy setup                  | ✅ Yes      | ❌ Complex          |
| Best-effort transliteration | ✅ Yes      | ❌ Not focused      |

---

## Roadmap

Planned improvements for upcoming versions:

- Better Indic-language transliteration accuracy
- Improved script-to-script conversions
- Automatic source language detection
- Optional CLI support (`npx name-lingua`)
- TypeScript type definitions

---

## Support & Contributions

If you find this package useful:

- Star the repository on GitHub
- Report issues or suggest improvements
- Submit pull requests to enhance language support

Your feedback helps make `name-lingua` better for everyone.

<!-- ## Additional Enhancements

If you’re interested, future updates can include:

- A **clear disclaimer section** explaining best-effort transliteration and language limitations
- A **marketing-focused description** optimized for npm SEO and discoverability
- A **quick comparison section** highlighting why `name-lingua` is a better choice than alternatives
- Optimized wording and structure to improve **GitHub stars and npm visibility**

Feel free to suggest or contribute ideas to make `name-lingua` even better. -->
