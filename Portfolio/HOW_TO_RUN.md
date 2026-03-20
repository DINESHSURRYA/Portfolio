# 🚀 Portfolio — How to Run

A modern developer portfolio built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS**.

---

## Prerequisites

Make sure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | ≥ 18.x | https://nodejs.org |
| npm | ≥ 9.x (comes with Node) | — |

---

## 1. Install Dependencies

```bash
cd Portfolio
npm install
```

---

## 2. Start Development Server

```bash
npm run dev
```

- Opens at **http://localhost:5173** by default.
- Hot Module Replacement (HMR) is enabled — changes reflect instantly.

---

## 3. Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

---

## 4. Preview the Production Build

```bash
npm run preview
```

Serves the `dist/` folder locally at **http://localhost:4173**.

---

## 5. Lint

```bash
npm run lint
```

Runs ESLint with TypeScript rules.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 4 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Routing | React Router DOM v7 |

---

## Project Structure

```
Portfolio/
├── public/          # Static assets
├── src/
│   ├── components/  # Reusable UI & layout components
│   │   ├── ui/      # Base UI primitives
│   │   └── layout/  # Layout components (Header, Footer, etc.)
│   ├── lib/         # Utility functions (e.g. cn helper)
│   └── App.tsx      # Root application component
├── index.html       # Entry HTML
├── vite.config.ts   # Vite configuration
├── tailwind.config.js
└── tsconfig.json
```
