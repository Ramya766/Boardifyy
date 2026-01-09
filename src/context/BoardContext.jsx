import React, { createContext, useContext, useState, useEffect } from 'react';
import { showSuccessToast, showErrorToast } from '../utils/toast';

const BoardContext = createContext();

const COLUMNS = ['Backlog', 'In Progress', 'Review', 'Completed'];

// Client color palette for color-coding (with dark mode support)
const CLIENT_COLORS = [
  'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-700',
  'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 border-purple-300 dark:border-purple-700',
  'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700',
  'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 border-orange-300 dark:border-orange-700',
  'bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-200 border-pink-300 dark:border-pink-700',
  'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 border-indigo-300 dark:border-indigo-700',
];

export const useBoard = () => {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error('useBoard must be used within BoardProvider');
  }
  return context;
};

export const BoardProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    // Load from localStorage on initial mount
    try {
      const saved = localStorage.getItem('kanban-tasks');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
    }
    return [];
  });

  // Save to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }, [tasks]);

  const addTask = (taskData) => {
    try {
      const newTask = {
        id: Date.now().toString(),
        title: taskData.title,
        client: taskData.client || '',
        description: taskData.description || '',
        column: taskData.column || 'Backlog',
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [...prev, newTask]);
      showSuccessToast('Task added successfully!');
      return newTask;
    } catch (error) {
      console.error('Error adding task:', error);
      showErrorToast('Something went wrong');
      return null;
    }
  };

  const updateTask = (taskId, updates) => {
    try {
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
      );
      showSuccessToast('Task updated!');
    } catch (error) {
      console.error('Error updating task:', error);
      showErrorToast('Something went wrong');
    }
  };

  const deleteTask = (taskId) => {
    try {
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      showSuccessToast('Task deleted');
    } catch (error) {
      console.error('Error deleting task:', error);
      showErrorToast('Something went wrong');
    }
  };

  const moveTask = (taskId, newColumn) => {
    try {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? { ...task, column: newColumn } : task
        )
      );
      showSuccessToast(`Task moved to ${newColumn}`);
    } catch (error) {
      console.error('Error moving task:', error);
      showErrorToast('Something went wrong');
    }
  };

  const getClientColorClass = (clientName) => {
    if (!clientName) return 'bg-gray-100 dark:bg-gray-800/50 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-700';
    // Simple hash function to consistently assign colors to clients
    let hash = 0;
    for (let i = 0; i < clientName.length; i++) {
      hash = clientName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % CLIENT_COLORS.length;
    return CLIENT_COLORS[index];
  };

  const value = {
    tasks,
    columns: COLUMNS,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getClientColorClass,
  };

  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
};
