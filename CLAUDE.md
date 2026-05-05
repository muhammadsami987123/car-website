# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 🛠 Development Commands

Since this is a static frontend project, no build or compilation steps are required.

- **Run Locally**: Open `index.html` directly in a browser or use a local server (e.g., VS Code Live Server, `http-server`).
- **Local Server (npm)**: `npx http-server .`

## 📐 Architecture & Structure

Velocité is a static multi-page website built with a "data-driven" approach for its inventory.

### Core Architecture
- **Data Store**: All vehicle information is centralized in `assets/cars.js` within the `carsData` array. This acts as the "single source of truth" for the entire site.
- **Dynamic Injection**: Pages (like `index.html` and `inventory.html`) use JavaScript to fetch data from `carsData` and dynamically generate HTML components (cards, sliders, lists).
- **Shared Components**: Navigation and Footer are defined as template strings in `assets/cars.js` and injected into `#nav-container` and `#footer-container` across all pages to ensure consistency.
- **Styling**: Uses **Tailwind CSS** (via CDN) for layout and utility styling, supplemented by `assets/style.css` for complex 3D transformations, custom animations (parallax, particles), and theme-specific gradients.

### Key File Roles
- `assets/cars.js`: Contains the vehicle database, global navigation/footer HTML, and utility functions (e.g., `fmt` for price formatting).
- `index.html`: Landing page featuring a high-impact hero slider and featured car grids.
- `inventory.html`: The primary catalog with category-based filtering logic.
- `car-details.html`: Dynamic page that uses URL parameters (`?id=X`) to display specific car data from the database.
- `assets/style.css`: Handles the "luxury" aesthetic, including `.card-3d` effects and `.gradient-text`.
