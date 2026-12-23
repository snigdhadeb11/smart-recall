# Smart Recall

[Try Smart Recall](https://snigdhadeb11.github.io/smart-recall/) · [Product case study](https://snigdhadeb11.github.io/product-portfolio/recall.html) · [Product brief and evaluation](PRODUCT.md)

A group moves a deadline. Which message confirms it? Find a relevant message in a WhatsApp text export, check nearby replies and save the evidence for the current session.

## Try it in a minute

1. Pick the sample deadline question. Compare the Friday proposal with Monday's approval.
2. Open the dinner example. A suggested reservation is still pending.
3. Choose Import chat, Try example, then Load chat. Search for design review. Compare the two rooms, save the correction, then clear the session.

## Implementation

TypeScript search and parsing, native browser modules and responsive CSS. The app scans tokens locally and supports exact quoted phrases. Matched messages can be sorted by relevance or newest within each chat. Input order must be chronological. Status hints use simple rules and can be wrong. No LLM, server-side chat processing or account integration.

Use Node 24 to run `node build.mjs` and `node --test tests/*.mjs`. The build strips TypeScript syntax and writes the browser module. It does not type-check. Commit the generated engine.js alongside source changes. Run `python3 -m http.server 8000` and visit http://localhost:8000. GitHub Pages serves main at the repository root.

## Privacy

Only use conversations you may process. Files stay in browser memory and clear on refresh. Don't commit personal exports, screenshots or credentials. Reproduce issues with invented messages.

Independent project by Snigdha Deb, developed with AI assistance. Not affiliated with WhatsApp or Meta.
