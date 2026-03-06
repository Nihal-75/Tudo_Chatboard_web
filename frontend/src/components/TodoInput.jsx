import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TodoInput = ({ onAdd }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('TodoInput handleSubmit called');
    if (title.trim()) {
      console.log('title is valid, calling onAdd');
      onAdd(title);
      setTitle('');
    } else {
      console.log('title is empty');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <div className="relative flex-grow group">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full px-5 py-3 bg-white border border-gray-200 rounded-xl shadow-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
        />
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity">
           <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded border border-gray-200">Press Enter</span>
        </div>
      </div>
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl font-semibold shadow-md shadow-indigo-200 transition-all duration-200 flex items-center gap-2 active:scale-95"
      >
        <Plus className="h-5 w-5" />
        <span className="hidden sm:inline">Add Task</span>
      </button>
    </form>
  );
};

export default TodoInput;
