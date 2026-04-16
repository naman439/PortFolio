# Naman Arya — Software Engineer Portfolio

A premium, production-grade Software Engineering portfolio built with Next.js, optimized for high performance, and utilizing a custom dark-themed CSS Modules design system.

## 🚀 Overview

This portfolio showcases engineering depth, technical case studies, and advanced algorithmic problem-solving. It goes beyond simple UI presentations by providing deep architectural insights into full-stack and backend projects.

### Key Features
- **Dynamic Project Details:** Custom routing (`/projects/[slug]`) for detailed case studies covering system architecture, challenges, solutions, and metrics.
- **Elite Dark Theme:** Hand-crafted CSS variables and modules avoiding generic UI libraries, providing a highly tailored, low-latency UI.
- **Micro-Animations:** Strategic scroll-spy and fade-up layout animations using `framer-motion`.
- **Engineering Ledger:** Dedicated sections for LeetCode statistics, GitHub contributions, backend system design topics, and detailed tech-stack components.
- **Fully Responsive:** Layout flawlessly scales down from 4K resolutions to mobile screens.

## 🛠 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (Pages Router)
- **Styling:** CSS Modules (`.module.css`) + Custom Design Tokens
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Deployment & Hosting:** Vercel

## ⚙️ Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/naman439/portfolio-nextjs.git
   cd portfolio-nextjs
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `components/`: Modular, reusable UI elements (Hero, Navbar, Project Cards).
- `pages/`: Next.js file-based routing. Features the primary layout `index.js` and the dynamic architecture pages `projects/[slug].js`.
- `data/`: Centralized JSON/JS records for rendering content and driving components smoothly.
- `styles/`: Core theme `.css` variables, typography tokens, grid classes, and component-scoped styling.
- `public/`: Static files, SVG icons, and Resume `.pdf` hosting.

## 🎯 Featured Architectural Case Studies
- **Aspira (AI Interview Platform):** Designed using a streaming-first WebSockets architecture handling asynchronous LLM evaluations with sub-200ms strict latency.
- **Flipkart Commerce Hub Proxy:** Distributed checkout optimization resolving specific indexing challenges with Layer 1 memory and Layer 2 Redis caching strategies.

---
*Built meticulously by [Naman Arya](https://github.com/naman439).*
