# Random Quote Generator

A minimal, responsive random quote generator built with HTML, CSS, and vanilla JavaScript—no build tools or dependencies required.

## Features

- **Curated quote collection** — 16 quotes organized across 4 categories (`Wisdom`, `Courage`, `Creativity`, and `Life`).
- **Category filtering** — View quotes from all categories or filter down to a specific topic using accessible toggle buttons (`aria-pressed`).
- **Non-repeating random selection** — Avoids showing the same quote twice in a row when switching within a category.
- **Smooth transitions** — Subtle fade and slide transitions between quotes, respecting `prefers-reduced-motion`.
- **One-click copy** — Copies `"quote" — author` to the clipboard with a `Copied!` state and a fallback for local `file://` pages.
- **Keyboard support** — Press `Space` anywhere outside interactive controls to load a new quote, with clear `:focus-visible` outlines.
- **Responsive layout** — Adapts cleanly from desktop down to mobile screens (`<= 480px`).

## Getting Started

Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/mangalesh1903-eng/random-quote-generator.git
cd random-quote-generator
```

Then either:

- Double-click `index.html` to open it directly in any browser, **or**
- Serve it locally (for example, with Python):

  ```bash
  python3 -m http.server 8000
  ```

  and visit `http://localhost:8000`.

## Project Structure

```text
random-quote-generator/
├── index.html   # Page markup, semantic structure, and Google Fonts links
├── style.css    # Theme variables, typography, layout, transitions, and responsive rules
├── script.js    # Quote data, filtering, transitions, clipboard copy, and keyboard handling
└── README.md    # Project documentation
```

## Customization

### Add or edit quotes

Open `script.js` and edit the `QUOTES` array. Each entry follows this format:

```javascript
{
  text: "Your quote text here.",
  author: "Author Name",
  category: "Wisdom",
}
```

### Add a new category

1. Add a matching filter button inside `.filters` in `index.html`:

   ```html
   <button type="button" class="filter-btn" data-category="Focus" aria-pressed="false">Focus</button>
   ```

2. Add one or more quote objects in `script.js` with `category: "Focus"`.

### Change the color theme or fonts

All palette colors, fonts, border radii, and shadows are defined as CSS custom properties in `:root` at the top of `style.css` (`--bg-page`, `--bg-surface`, `--text-primary`, `--accent`, `--font-serif`, `--font-sans`, etc.).

## Keyboard Shortcut

| Key | Action |
| --- | --- |
| `Space` | Show a new random quote (when focus is not on a button or link) |

## Deploying with GitHub Pages

1. Go to your repository on GitHub and open **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then click **Save**.

GitHub will publish the site at `https://<your-username>.github.io/random-quote-generator/`.
