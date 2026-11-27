# Celebre — Photo Gallery

A responsive React photo gallery application built with Vite and Tailwind CSS that fetches images from the [Lorem Picsum API](https://picsum.photos/).

## Features

- **Photo Grid & Cards**: Displays photos in a responsive grid (`1` column on mobile, `2` on medium screens, `4` on large screens) with the author's name and a link to view the full-resolution image.
- **Search by Author**: Case-insensitive author search bar (`Search.jsx`) using `useMemo`, `useCallback`, and `React.memo`.
- **Favourites**: Toggle favourite photos using a `useReducer` state hook (`favouriteReducer.jsx`), persisted automatically in `localStorage` under the `favourites` key, with a header toggle to switch between all photos and favourites.
- **Pagination**: Client-side pagination displaying 10 photos per page (`PageControl.jsx`).
- **Loading & Error States**: Displays a loading spinner (`Spinner.jsx`) while fetching data and a fallback message if the request fails.

## Project Structure

```text
Gallery-Page/
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages deployment workflow
├── public/                     # Static public assets
├── src/
│   ├── components/
│   │   ├── Card.jsx            # Individual photo card with View link & favourite toggle
│   │   ├── Gallery.jsx         # Photo grid & localStorage favourites integration
│   │   ├── PageControl.jsx     # Previous / Next pagination controls
│   │   ├── Search.jsx          # Memoized author search input
│   │   └── Spinner.jsx         # Loading spinner
│   ├── hooks/
│   │   ├── favouriteReducer.jsx # Reducer for toggling favourite photo IDs
│   │   └── useFetch.jsx        # Custom hook to fetch photos from Picsum
│   ├── App.jsx                 # Main application layout, search, filter & pagination state
│   ├── index.css               # Tailwind CSS import and base styles
│   └── main.jsx                # React root entry point
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v24 recommended, matching the CI workflow)
- npm

### Installation

```bash
npm install
```

### Development

Start the local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

## Deployment

This project is configured for GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and `base: '/Gallery-Page/'` in [`vite.config.js`](vite.config.js). Pushing to the `main` branch (or triggering the workflow manually) builds `dist/` and deploys it to GitHub Pages.
