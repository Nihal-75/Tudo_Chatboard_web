import React, { useState } from 'react';
import { Trash2, Check, Edit2, X, Save } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const handleUpdate = () => {
    if (title.trim() && title !== todo.title) {
      onUpdate(todo._id, { title });
    }
    setIsEditing(false);
  };

  return (
    <div className={`group flex items-center justify-between p-4 bg-white/70 rounded-2xl shadow-sm border border-transparent hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 mb-3 glass ${todo.isCompleted ? 'opacity-70' : ''}`}>
      <div className="flex items-center gap-4 flex-grow">
        <button
          onClick={() => onToggle(todo._id, !todo.isCompleted)}
          className={`h-6 w-6 rounded-lg flex items-center justify-center transition-all duration-300 ${
            todo.isCompleted 
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
              : 'border-2 border-gray-200 text-transparent hover:border-indigo-500 hover:scale-110 active:scale-90'
          }`}
        >
          <Check className="h-4 w-4" />
        </button>
        
        {isEditing ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
            autoFocus
            className="flex-grow text-base font-medium text-gray-900 bg-transparent border-b-2 border-indigo-500 focus:outline-none py-1 transition-all"
          />
        ) : (
          <span className={`text-base font-semibold transition-all duration-300 ${
            todo.isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'
          }`}>
            {todo.title}
          </span>
        )}
      </div>
      
      <div className="flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 transform sm:translate-x-2 sm:group-hover:translate-x-0">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-sm sm:shadow-none border border-transparent hover:border-indigo-100"
          title="Edit task"
        >
          {isEditing ? <X className="h-5 w-5" /> : <Edit2 className="h-5 w-5" />}
        </button>
        <button
          onClick={() => onDelete(todo._id)}
          className="p-2 text-gray-400 hover:text-rose-500 hover:bg-white rounded-xl transition-all shadow-sm sm:shadow-none border border-transparent hover:border-rose-100"
          title="Delete task"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
