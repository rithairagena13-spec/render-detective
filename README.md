# 🔍 Render Detective

**Explore React rendering, understand component behavior, and discover practical performance optimization techniques.**

Render Detective is an interactive React application built to demonstrate how React components render and re-render, how state is preserved or reset, and how developers can reduce unnecessary rendering.

The project provides practical examples of React rendering behavior through interactive demonstrations and a contact directory.

## ✨ Features

### 1. Parent and Child Rendering
- Demonstrates how state updates trigger component re-renders.
- Uses browser Console logs to observe rendering behavior.
- Shows how parent updates can cause child components to render again.

### 2. State Preservation and Resetting
- Demonstrates how React preserves component state.
- Explores the role of component identity and keys.
- Shows how changing a key resets component state.

### 3. Interactive Contact Directory
- Displays a collection of sample contacts.
- Supports case-insensitive searching by name, email, and role.
- Filters contacts by favorites.
- Allows users to add and remove favorites.
- Updates the favorite count dynamically.
- Displays an empty state when no contacts match the search.

### 4. Rendering Optimization
- Uses `React.memo` to reduce unnecessary child component renders.
- Uses `useCallback` to maintain a stable callback reference.
- Uses `useMemo` to cache filtered contact results.
- Uses stable contact IDs as React list keys.

### 5. Theme Switching
- Supports light and dark themes.
- Updates the dashboard, section cards, search controls, and contact cards.
- Provides a consistent interface across both themes.

## 🛠️ Technologies Used

- React 19
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- CSS
- Lucide React (if used in the project)

## 📂 Project Structure

```text
render-detective/
├── public/
├── src/
│   ├── components/
│   │   ├── ContactCard.jsx
│   │   ├── ContactDirectory.jsx
│   │   ├── ContactList.jsx
│   │   ├── Header.jsx
│   │   ├── RenderCounter.jsx
│   │   ├── RenderLogger.jsx
│   │   ├── SectionCard.jsx
│   │   ├── StatePreservation.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/
│   │   └── contacts.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- A code editor such as Visual Studio Code

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate into the project directory:

   ```bash
   cd render-detective
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 🧠 React Concepts Practiced

| Concept | Purpose |
|---|---|
| `useState` | Manage component state |
| `useEffect` | Observe component commit behavior |
| `useMemo` | Cache calculated values |
| `useCallback` | Maintain stable function references |
| `React.memo` | Skip rendering when props are unchanged |
| Component Keys | Preserve or reset component identity |
| Controlled Inputs | Manage search input state |
| Immutable Updates | Update contact data without mutation |
| React DevTools Profiler | Inspect component rendering performance |

## 🔬 How to Explore Rendering Behavior

1. Open the application in your browser.
2. Open Developer Tools using `F12`.
3. Navigate to the Console tab.
4. Interact with the counter and contact directory.
5. Observe which components render again.
6. Use React Developer Tools Profiler to inspect component updates and rendering performance.

**Note:** React Strict Mode may cause additional render and effect logs during development. This is expected behavior.

## 🎯 Project Objectives

- Understand React's trigger, render, and commit phases.
- Identify common causes of component re-renders.
- Understand how React preserves and resets state.
- Practice component composition and reusable components.
- Apply memoization techniques appropriately.
- Identify unnecessary rendering using Console logs and React DevTools Profiler.
- Build an interactive application using modern React practices.

## 👩‍💻 Author

**Ritha Iragena**

Built as a practical React learning project.

---

**Render Detective — Understand the render. Improve the experience.**