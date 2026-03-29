# Worcspace — Knowledge Base UI

A pixel-accurate React + Tailwind CSS implementation of the Worcspace Knowledge Base screens, built from a Figma design.

## Tech Stack

| Tool        | Version |
|-------------|---------|
| Framework   | React 19 (functional components + hooks) |
| Styling     | Tailwind CSS v3 |
| Bundler     | Vite 8 |

## Brand Colors

- **Primary**: `#4F46E5`
- **Secondary**: `#1E1B4B`

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx            # Top navigation bar
│   │   └── Sidebar.jsx           # Left sidebar with active state
│   ├── knowledge-base/
│   │   ├── KBCard.jsx            # Single KB card with dropdown menu
│   │   ├── KBGrid.jsx            # 3-column grid + empty state
│   │   ├── CreateKBModal.jsx     # Right-drawer modal to create KB
│   │   ├── EditKBModal.jsx       # Right-drawer modal to edit KB
│   │   └── KBDetailModal.jsx     # Centered dialog to view full details
│   └── ui/
│       ├── Icon.jsx              # Centralised SVG icon system
│       ├── Button.jsx            # Primary / ghost button variants
│       ├── SearchInput.jsx       # Reusable search bar
│       ├── Modal.jsx             # Generic right-drawer shell
│       └── Pagination.jsx        # Rows-per-page + page navigation
├── constants/
│   ├── navigation.js             # Sidebar nav groups, dropdown data
│   └── mockData.js               # Seed KB items (6 cards)
├── hooks/
│   ├── useKnowledgeBase.js       # CRUD operations + search filtering
│   └── useModal.js               # open / close / toggle state
├── pages/
│   └── KnowledgeBasePage.jsx     # Composes all components
├── App.jsx                       # Root layout (Header + Sidebar + Page)
├── main.jsx                      # Entry point
└── index.css                     # Tailwind directives + Google Font
```

## Getting Started

```bash
npm install
npm run dev
# open http://localhost:5173
```

## Features

- **Pixel-accurate** replica of both Figma screens (Home + Create New modal)
- **Create New** button opens a right-drawer modal with form validation (Name is required)
- **Card click** opens a centered dialog showing the full title and description
- **Three-dot menu** on each card with **Edit** and **Delete** options
- **Edit** opens a right-drawer modal to update the card description
- **Delete** removes the card from the grid
- **Live search** filters cards instantly by title or description
- **Pagination** with rows-per-page selector and page navigation
- Newly created items appear in the grid with today's date
- Modals close on overlay click or Escape key press
- Component-based architecture with reusable UI primitives
- Custom hooks for state management (separation of concerns)
