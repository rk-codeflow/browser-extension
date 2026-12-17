# Frontend Mentor - Browser extensions manager UI solution

This is a solution to the [Browser extensions manager UI challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/browser-extension-manager-ui-yNZnOfsMAp). The project is a responsive interface for browsing and managing a list of sample extensions, built with HTML, Tailwind CSS, and vanilla JavaScript.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

The challenge asks users to be able to:

- Toggle extensions between active and inactive states.
- Filter the list to show all, active, or inactive extensions.
- Remove extensions from the list.
- Select a light or dark color theme.
- View a responsive layout that adapts to their device's screen size.

The implementation renders 12 sample extensions from `data.json`, keeps the selected filter when an extension is toggled or removed, and saves the selected theme in `localStorage`. The card grid uses one column on small screens, two on medium screens, and three on large screens.

Extension status changes and removals are stored in memory and reset when the page reloads.

### Screenshot

**Placeholder:** Add a screenshot of the completed interface as `screenshot.jpg` in the project root, then replace this paragraph with `![Browser extensions manager screenshot](./screenshot.jpg)`.

### Links

- Repository URL: [Browser extension manager on GitHub](https://github.com/rk-codeflow/browser-extension)
- Solution URL: [Placeholder — replace with your Frontend Mentor submission](https://example.com/solution)
- Live Site URL: [Placeholder — replace with your deployed site](https://example.com/browser-extension)

## My process

The interface is structured in `index.html`, styled with Tailwind utility classes and custom CSS, and populated from `data.json` through `src/script.js`. JavaScript handles filtering, extension state changes, removal, and theme selection.

### Built with

- HTML5 markup.
- Tailwind CSS 3.4 with a custom color palette and light/dark gradients.
- CSS Grid for the responsive extension list.
- Vanilla JavaScript
- `localStorage` for theme persistence.

To work on the styles locally, run `npm install`, then `npm run dev`. This watches `tailwind.css` and writes the generated styles to `src/style.css`. Serve the project root with a local HTTP server and open `index.html` in a browser that supports JSON module imports with `with { type: "json" }`.

## Author

- Name — Raj Kiran Chaudhary.
- GitHub — [@rk-codeflow](https://github.com/rk-codeflow).
- Website — [Placeholder — add your personal website](https://example.com/portfolio).
- Frontend Mentor — [Placeholder — replace yourusername](https://www.frontendmentor.io/profile/yourusername).
- Twitter — [Placeholder — replace yourusername](https://www.twitter.com/yourusername).

## Acknowledgments

Thanks to Frontend Mentor for the challenge brief, design guidance, and starter assets.
