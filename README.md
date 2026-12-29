# Cleeny — Residential & Commercial Cleaning Agency

A modern, responsive residential and commercial cleaning agency website built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- **Announcement Bar & Responsive Navbar:** Top promo bar, active route highlights, mobile drawer menu, and booking/account actions.
- **Hero Section with Integrated Quote Form:** Above-the-fold quotation form supporting property type, multi-select cleaning services, preferred date, and inline validation.
- **Promotional Scrolling Ticker:** Smooth continuous marquee highlighting offers and eco-friendly practices.
- **Centralized Services & Detail Pages:** Deep-charcoal services showcase powered by `src/data/cleaningData.js` with dynamic `/services/:slug` detail pages.
- **Why Choose Us & Agency Overview:** Trust-indicator cards, animated statistics, 3-step cleaning process, and team showcase.
- **Interactive Before & After Portfolio:** Project showcase with a draggable before-and-after image comparison slider (`react-compare-image`) and client testimonials.

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- React Router DOM 6
- React Icons, React CountUp, React Compare Image, Swiper

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Includes `vercel.json` for single-page application (SPA) client-side routing on Vercel.
