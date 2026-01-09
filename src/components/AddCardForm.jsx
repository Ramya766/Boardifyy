import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';

const AddCardForm = ({ columnName, onClose }) => {
  const { addTask } = useBoard();
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (formData.title.trim()) {
      addTask({
        ...formData,
        column: columnName,
      });
      setFormData({
        title: '',
        client: '',
        description: '',
      });
      if (onClose) {
        onClose();
      }
    }
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    setFormData({
      title: '',
      client: '',
      description: '',
    });
    if (onClose) {
      onClose();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
      className="bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg p-4 border-2 border-blue-400 dark:border-blue-500 mb-3 animate-fade-in"
    >
      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Task title *"
        required
        className="w-full mb-2 px-3 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 text-gray-900 dark:text-gray-100 transition-all duration-200"
        autoFocus
      />
      <input
        type="text"
        name="client"
        value={formData.client}
        onChange={handleChange}
        placeholder="Client name (optional)"
        className="w-full mb-2 px-3 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 text-gray-900 dark:text-gray-100 transition-all duration-200"
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
        rows="3"
        className="w-full mb-3 px-3 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 text-gray-900 dark:text-gray-100 resize-none transition-all duration-200"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-medium"
        >
          Add Task
        </button>
        {onClose && (
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 font-medium"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AddCardForm;
