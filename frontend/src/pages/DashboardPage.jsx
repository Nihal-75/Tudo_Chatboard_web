import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTodos, createTodo, updateTodoApi, deleteTodoApi } from '../api/todos';
import Navbar from '../components/Navbar';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';
import { Loader2, ClipboardList } from 'lucide-react';

const DashboardPage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { user } = useAuth();

  const fetchTodos = useCallback(async () => {
    try {
      const data = await getTodos(user.token);
      setTodos(data);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAddTodo = async (title) => {
    console.log('DashboardPage handleAddTodo called with:', title);
    try {
      console.log('Calling createTodo API...');
      const newTodo = await createTodo(title, user.token);
      console.log('createTodo success:', newTodo);
      setTodos([newTodo, ...todos]);
    } catch (err) {
      console.error('handleAddTodo error:', err);
      setError('Failed to add task');
    }
  };

  const handleToggleTodo = async (id, isCompleted) => {
    try {
      const updated = await updateTodoApi(id, { isCompleted }, user.token);
      setTodos(todos.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      const updated = await updateTodoApi(id, updates, user.token);
      setTodos(todos.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodoApi(id, user.token);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <header className="mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            My Tasks
          </h1>
          <p className="mt-2 text-gray-500 font-medium text-lg">
            Manage your daily goals and stay productive.
          </p>
        </header>

        <div className="mb-10">
          <TodoInput onAdd={handleAddTodo} />
        </div>

        {error && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl text-sm font-medium flex justify-between items-center glass">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span>
              {error}
            </span>
            <button onClick={() => setError('')} className="text-xs hover:underline decoration-2 underline-offset-2 opacity-70 hover:opacity-100 transition-opacity">Dismiss</button>
          </div>
        )}

        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 text-gray-400">
              <Loader2 className="h-12 w-12 animate-spin mb-4 text-indigo-500" />
              <p className="font-medium text-gray-500">Loading your tasks...</p>
            </div>
          ) : todos.length > 0 ? (
            <div className="grid grid-cols-1 gap-1">
              {todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                  onUpdate={handleUpdateTodo}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-28 bg-white/50 rounded-3xl border-2 border-dashed border-gray-200 glass animate-in fade-in zoom-in duration-500">
              <div className="bg-indigo-50 p-5 rounded-full mb-6">
                <ClipboardList className="h-14 w-14 text-indigo-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">No tasks yet</h3>
              <p className="text-gray-500 mt-2 max-w-xs text-center font-medium">
                You haven't added any tasks. Start by typing something above!
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Professional Todo App. Powered by MERN Stack.
      </footer>
    </div>
  );
};

export default DashboardPage;
