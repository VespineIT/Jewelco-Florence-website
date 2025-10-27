# Jewelco Florence - Frontend Project

This is a frontend-only project for **Jewelco Florence**, a luxury jewelry and gems store. It is built using Next.js (App Router), React, and Tailwind CSS.

## Project Goal

The goal is to create a modern, luxurious, and highly performant frontend experience. All data is mocked and served from a static `public/data.json` file to simulate a headless architecture.

## Tech Stack

* **Framework:** Next.js (App Router)
* **Library:** React (JSX)
* **Styling:** Tailwind CSS
* **Theming:** `next-themes` (for OS-preference dark mode + manual toggle)
* **Animation:** `framer-motion` (for hero and page load animations)
* **Icons:** `react-icons`

## Key Features

* **9 Static Pages:** Home, Collections, Product Detail (Dynamic), Cart, Booking, Gallery, Contact, and About.
* **Dark Mode:** Respects `prefers-color-scheme` and is manually toggleable.
* **Client-Side Cart:** Uses React Context and `localStorage` for persistence.
* **Mini Cart:** A slide-over component for easy cart access.
* **Mock Forms:** Booking and Contact forms with frontend validation and mock success states.
* **Dynamic Product Pages:** Statically generated (SSG) for all products in `data.json` using `generateStaticParams`.
* **Responsive Design:** Fully mobile-optimized with a hamburger menu and responsive grids.
* **Refined Animations:** Subtle gold shimmer, fade-ins, and micro-interactions.

---

## Getting Started

### Prerequisites

* Node.js (v18.x or later)
* npm, yarn, or pnpm

### 1. Clone the repository

```bash
git clone <repository-url>
cd jewelco-florence-frontend