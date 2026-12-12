# Department of MCT, Daffodil International University — Redesign (Lab Final)

A clean, modern, multi-page redesign of `https://daffodilvarsity.edu.bd/department/mct` built with **pure HTML5, CSS3, and vanilla JavaScript** (no frameworks, no build step). Double-click `index.html` to run immediately.

## File Structure

```text
mct-diu-redesign/
├── index.html          # Hero + Apply CTA, animated stats, 6 tracks, news, events, scholarship banner, quick links
├── about.html          # Mission, vision, Head of Department message
├── academics.html      # BSc in MCT overview & 6 creative-tech specialization tracks
├── faculty.html        # Searchable bilingual faculty directory
├── events.html         # Search + category filter for department events
├── news.html           # Search + category filter for department news
├── resources.html      # Grouped DIU portals, academic guides & software links
├── contact.html        # JS-validated contact form + office details & campus map
├── css/style.css       # DIU-green primary, vibrant accent, glassmorphism, deep-navy dark mode
├── js/main.js          # Shared navbar/footer, theme/lang wiring, IntersectionObserver reveal, page renderers
├── js/i18n.js          # EN | বাংলা translations (data-i18n) + Hind Siliguri font + Bangla digits
├── js/chatbot.js       # Floating AI chatbot (offline keyword KB + optional LLM_API_KEY with fallback)
├── data/content.js     # Bilingual arrays for stats, programs, news, events, faculty & resources (marked with TODOs)
└── assets/images/      # Local WebP photos + favicon.svg
```

## Key Features
- **Dark Mode**: `[data-theme="dark"]` deep-navy palette (`#091121`), saved in `localStorage`, respects `prefers-color-scheme`, and applies before first paint via an inline `<head>` script (zero flash).
- **Bangla (`EN | বাংলা`)**: Instant no-reload translation using `data-i18n` and bilingual `_en` / `_bn` fields in `data/content.js`, switching typography to **Hind Siliguri** and persisting in `localStorage`.
- **AI Chatbot**: Floating widget on every page with suggested questions and typing indicator. Works offline in English and Bangla; paste an API key into `LLM_API_KEY` at the top of `js/chatbot.js` to query an LLM with automatic local fallback.
- **Responsive & Accessible**: Mobile-first Grid/Flexbox (`360px` to `1440px`, no horizontal overflow), skip link, visible focus rings, keyboard Escape handling, and `prefers-reduced-motion` support.
