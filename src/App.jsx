import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BoardProvider } from './context/BoardContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import Home from './pages/Home';
import './styles.css';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg p-8 border border-gray-200/50 dark:border-gray-700/50">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            About
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            A minimal Kanban board application designed for freelancers to
            manage their tasks efficiently.
          </p>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mt-6 mb-2">
            Features
          </h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>Drag and drop tasks between columns</li>
            <li>Add, edit, and delete tasks</li>
            <li>Client color-coding for easy identification</li>
            <li>Automatic data persistence</li>
            <li>Clean, distraction-free interface</li>
            <li>Dark mode support</li>
            <li>Toast notifications for all actions</li>
          </ul>
          <div className="mt-6">
            <Link
              to="/"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
            >
              ← Back to Board
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const AppContent = () => {
  const { theme } = useTheme();

  return (
    <Router>
      <div className="min-h-screen transition-colors duration-300">
        <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
              <Link
                to="/"
                className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              >
                boardifyy
              </Link>
              <div className="flex items-center gap-4">
                <Link
                  to="/about"
                  className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                >
                  About
                </Link>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={theme}
        />
      </div>
    </Router>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <BoardProvider>
        <AppContent />
      </BoardProvider>
    </ThemeProvider>
  );
};

export default App;
