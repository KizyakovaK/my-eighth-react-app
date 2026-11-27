import React, { createContext, useContext, useState, useEffect } from 'react';

const TodoContext = createContext(null);

export const TodoProvider = ({ children }) => {
  // Ленивая инициализация из localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // Синхронизация с localStorage при изменении
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Добавление
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  // Переключение статуса
  const toggleTodo = (id) => {
    setTodos(todos.map((t) => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  // Удаление
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Редактирование (Доп. задание)
  const editTodo = (id, newText) => {
    if (!newText.trim()) return;
    setTodos(todos.map((t) => 
      t.id === id ? { ...t, text: newText.trim() } : t
    ));
  };

  // Очистка выполненных (Доп. задание)
  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  return (
    <TodoContext.Provider value={{ 
      todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted 
    }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => useContext(TodoContext);