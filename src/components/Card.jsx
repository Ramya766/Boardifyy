import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';

const Card = ({ task }) => {
  const { updateTask, deleteTask, getClientColorClass } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    client: task.client,
    description: task.description,
  });
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.setData('application/json', JSON.stringify(task));
  };

  const handleDragEnd = (e) => {
    setIsDragging(false);
  };

  const handleEdit = (e) => {
    // Stop event from triggering card drag
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.stopPropagation();
    updateTask(task.id, editData);
    setIsEditing(false);
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    setEditData({
      title: task.title,
      client: task.client,
      description: task.description,
    });
    setIsEditing(false);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const clientColorClass = getClientColorClass(task.client);

  if (isEditing) {
    return (
      <div
        className="bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg p-4 border-2 border-blue-400 dark:border-blue-500 mb-3 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="text"
          name="title"
          value={editData.title}
          onChange={handleInputChange}
          placeholder="Task title"
          className="w-full mb-2 px-3 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 text-gray-900 dark:text-gray-100 transition-all duration-200"
          autoFocus
        />
        <input
          type="text"
          name="client"
          value={editData.client}
          onChange={handleInputChange}
          placeholder="Client name (optional)"
          className="w-full mb-2 px-3 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 text-gray-900 dark:text-gray-100 transition-all duration-200"
        />
        <textarea
          name="description"
          value={editData.description}
          onChange={handleInputChange}
          placeholder="Description"
          rows="3"
          className="w-full mb-3 px-3 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 text-gray-900 dark:text-gray-100 resize-none transition-all duration-200"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-medium"
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleEdit}
      className={`bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 p-4 border-l-4 mb-3 cursor-pointer transition-all duration-300 transition-shadow duration-300 hover:scale-[1.02] animate-slide-in ${
        isDragging ? 'opacity-50 scale-95 rotate-2' : ''
      } ${clientColorClass} border-gray-200/50 dark:border-gray-700/50`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 flex-1">
          {task.title}
        </h3>
        <button
          onClick={handleDelete}
          className="ml-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg hover:scale-110 transition-all duration-300 p-1"
          title="Delete task"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
      {task.client && (
        <div className="mb-2">
          <span className="text-xs font-medium px-2 py-1 rounded">
            {task.client}
          </span>
        </div>
      )}
      {task.description && (
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-3">
          {task.description}
        </p>
      )}
    </div>
  );
};

export default Card;
