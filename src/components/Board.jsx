import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';
import Column from './Column';
import AddCardForm from './AddCardForm';

const Board = () => {
  const { columns } = useBoard();
  const [showAddForm, setShowAddForm] = useState(null);

  const handleAddClick = (columnName, e) => {
    e.stopPropagation();
    setShowAddForm(showAddForm === columnName ? null : columnName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Kanban Board
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your freelance tasks
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((columnName) => (
            <div key={columnName} className="flex flex-col">
              <Column columnName={columnName} />
              <div className="mt-3">
                {showAddForm === columnName ? (
                  <AddCardForm
                    columnName={columnName}
                    onClose={() => setShowAddForm(null)}
                  />
                ) : (
                  <button
                    onClick={(e) => handleAddClick(columnName, e)}
                    className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-medium"
                  >
                    + Add Task
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Board;
