import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';
import Card from './Card';

const Column = ({ columnName }) => {
  const { tasks, moveTask } = useBoard();
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);

  const columnTasks = tasks.filter((task) => task.column === columnName);

  // Column header gradient colors
  const getColumnGradient = (column) => {
    switch (column) {
      case 'Backlog':
        return 'bg-gradient-to-r from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700';
      case 'In Progress':
        return 'bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700';
      case 'Review':
        return 'bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700';
      case 'Completed':
        return 'bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600 dark:from-gray-600 dark:to-gray-700';
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter((prev) => prev + 1);
    if (e.dataTransfer.types.includes('text/plain')) {
      setIsDragOver(true);
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter((prev) => {
      const newCounter = prev - 1;
      if (newCounter === 0) {
        setIsDragOver(false);
      }
      return newCounter;
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes('text/plain')) {
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    setDragCounter(0);

    try {
      const taskId = e.dataTransfer.getData('text/plain');
      if (taskId) {
        // Prevent dropping on the same column
        const task = tasks.find((t) => t.id === taskId);
        if (task && task.column !== columnName) {
          moveTask(taskId, columnName);
        }
      }
    } catch (error) {
      console.error('Error handling drop:', error);
    }
  };

  return (
    <div
      className={`flex-1 min-w-[280px] bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 ${
        isDragOver
          ? 'border-2 border-dashed border-blue-400 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-900/20 scale-[1.02]'
          : ''
      }`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div
        className={`${getColumnGradient(
          columnName
        )} text-white rounded-lg px-4 py-3 mb-4 shadow-lg`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{columnName}</h2>
          <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {columnTasks.length}
          </span>
        </div>
      </div>
      <div className="space-y-3 min-h-[200px]">
        {columnTasks.length === 0 ? (
          <div className="text-center py-8 text-gray-400 dark:text-gray-500 text-sm">
            <p>No tasks</p>
            <p className="text-xs mt-1">Drop tasks here</p>
          </div>
        ) : (
          columnTasks.map((task) => <Card key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
};

export default Column;
