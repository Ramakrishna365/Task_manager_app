# Task Manager Pro - React Application

A modern, full-featured task management web application built with **React**, **Vite**, and **React Router**.

## 🚀 Tech Stack

- **React 18** - UI library with hooks
- **Vite** - Fast build tool and dev server
- **React Router v6** - Client-side routing
- **Context API** - Global state management
- **LocalStorage** - Data persistence
- **Font Awesome** - Icons
- **CSS3** - Modern styling with animations

## ✨ Features

### 📊 **Dashboard**
- Real-time statistics overview
- Recent tasks display
- Beautiful gradient cards with icons

### ✅ **Tasks Management**
- **Create** tasks with full details
- **Read** and view all tasks
- **Update** existing tasks
- **Delete** with confirmation
- Toggle task status (pending ↔ completed)
- Search by title/description
- Filter by status and priority

### 📁 **Projects Management**
- Full CRUD operations
- Color-coded projects
- Task count tracking
- Status management (active/completed/archived)
- Date tracking (start/end dates)

### 🏷️ **Categories Management**
- Full CRUD operations
- Customizable icons and colors
- Task count per category
- Search functionality

## 🎨 UI/UX Highlights

- Modern gradient design
- Smooth animations and transitions
- Responsive layout (mobile, tablet, desktop)
- Component-based architecture
- Reusable form components
- Modal dialogs
- Color-coded priority badges
- Interactive hover effects

## 📦 Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open your browser to `http://localhost:5173`

## 🏗️ Project Structure

\`\`\`
src/
├── components/          # Reusable components
│   ├── Sidebar.jsx
│   ├── Modal.jsx
│   ├── TaskForm.jsx
│   ├── ProjectForm.jsx
│   └── CategoryForm.jsx
├── pages/              # Page components
│   ├── Dashboard.jsx
│   ├── Tasks.jsx
│   ├── Projects.jsx
│   └── Categories.jsx
├── context/            # State management
│   └── DataContext.jsx
├── App.jsx             # Main app component
├── App.css             # App styles
├── main.jsx            # Entry point
└── index.css           # Global styles
\`\`\`

## 🔑 Key React Concepts Used

- **Functional Components** - Modern React components
- **React Hooks** - useState, useEffect, useContext
- **Context API** - Global state without prop drilling
- **React Router** - SPA navigation
- **Controlled Forms** - Form handling with state
- **Custom Hooks** - useData hook for data access
- **Component Composition** - Reusable UI components

## 📝 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build

## 💾 Data Persistence

All data is stored in browser's localStorage, ensuring your tasks, projects, and categories persist between sessions.

## 🎯 Component Features

### DataContext Provider
- Centralized state management
- CRUD operations for all entities
- Automatic localStorage sync
- Sample data initialization

### Reusable Forms
- TaskForm - Handles task creation/editing
- ProjectForm - Handles project creation/editing
- CategoryForm - Handles category creation/editing

### Smart Filtering
- Real-time search
- Multiple filter options
- Responsive updates

## 🌟 Why React?

- **Component Reusability** - Build once, use everywhere
- **Better Code Organization** - Logical file structure
- **State Management** - Efficient data handling
- **Performance** - Virtual DOM for fast updates
- **Developer Experience** - Hot reload, debugging tools
- **Scalability** - Easy to extend and maintain

---

Built with ❤️ using React
