# 🚀 AI App Generator (Low-Code Fullstack Engine)

A metadata-driven web application runtime that converts JSON configurations into a fully functional workspace, dynamically generating UI layouts, database structures, REST API endpoints, and event workflows in real-time.

Inspired by [base44.com](https://base44.com/), this project is built to showcase a highly resilient low-code compiler engine that handles invalid configurations and unknown components gracefully without crashing the UI.

---

## ✨ Features & Architecture

### 🧠 1. Live Sync Fullstack Compilation
* **Dynamic Frontend Rendering**: Recursively crawls component configurations to draw forms, lists, cards, and input layout elements instantly in the preview canvas.
* **Prisma Schema Generation**: Automatically analyzes UI input fields (like `TextInput` or `EmailInput`) to compile database schemas on-the-fly.
* **Next.js REST API Compiler**: Generates server-side Next.js route handlers (`GET`/`POST` operations) for database mutations.
* **Workflow Code Generator**: Builds client-side React Hook handlers to coordinate network interactions between inputs and backend routes.

### 🛡️ 2. Resilient Error & Fallback Systems
* **Zod Schema Validation**: Parses, types, and defaults configurations.
* **JSON Syntax Parsing**: Captures compile-time syntax errors and displays precise validation paths and error diagnostics dynamically instead of crashing the application.
* **Graceful Degradation**: Renders a dotted warning fallback element for unknown or custom component types to maintain runtime stability.

### 🎨 3. Premium Interactive Design System
* **Dynamic Themes**: Interactive Dark/Light mode selector with custom CSS variables.
* **Aesthetic Polish**: Custom magnetic grid canvas hover animations, pulsing glowing orbs, sticky layouts, and a responsive workspace controller.
* **Workspace Management**: Built-in mock authentication with profile editing and Pro status upgrades.

---

## 🛠️ Technology Stack
* **Frontend**: Next.js 16 (App Router), React 19, TypeScript
* **Styling**: Tailwind CSS v4, custom theme variables, smooth micro-interactions
* **Validation**: Zod (Schema parsing and strict type-validation)
* **Database Representation**: Prisma

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18.x or higher recommended).

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/guptaumang1109/ai-app-generator.git
   cd ai-app-generator
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the development server with hot-reloading:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the landing page and enter the Workspace Builder.

### Production Build
To run compiler checks and compile the optimized production bundle:
```bash
npm run build
```
