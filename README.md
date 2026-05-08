# Dynamic Greeting Component

A simple React application demonstrating components, props, state management, and dynamic styling based on theme selection.

## Features

- ✨ **Dynamic Greeting**: Enter your name and see a personalized greeting
- 🌙 **Theme Toggle**: Switch between light and dark modes
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ⚡ **Built with React & Vite**: Fast and modern development experience

## Project Structure

```
src/
├── main.jsx           # React entry point
├── App.jsx            # Main component with state management
├── App.css            # Styling for light and dark modes
└── components/
    └── Greeting.jsx   # Child component displaying greeting message
```

## Requirements Met

✅ **Phase 1: Setup & State**
- React project initialized with Vite
- Two state variables: `name` and `isDarkMode`

✅ **Phase 2: User Interaction**
- Text input field with onChange event handler
- Theme toggle button that flips isDarkMode

✅ **Phase 3: Component Architecture**
- Greeting component created as child component
- Name passed as prop to Greeting
- Conditional rendering: "Hello, [Name]!" or "Hello, Guest!"

✅ **Phase 4: Styling**
- `.light-mode` and `.dark-mode` classes with distinct styles
- Dynamic class application using template literal

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository** (or navigate to the project directory)
```bash
cd todo-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open in browser**
The app will typically run at `http://localhost:5173`

## How to Use

1. Enter your name in the input field
2. Watch the greeting update in real-time
3. Click the theme button to toggle between light and dark modes
4. If you leave the input empty, the greeting displays "Hello, Guest!"

## Build for Production

```bash
npm run build
```

The optimized build will be created in the `dist` folder.

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with transitions and responsive design

## Learning Outcomes

This project demonstrates:
- React Hooks (useState)
- Component composition and props
- Conditional rendering
- Event handling
- Dynamic CSS classes
- React project structure

## Author

Your Name / CodeGuru Assignment

## License

This project is open source and available under the MIT License.
