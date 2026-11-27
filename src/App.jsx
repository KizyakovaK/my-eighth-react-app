import React, { useState } from 'react';
import { useTodos } from './context/TodoContext';
import { TodoForm } from './components/TodoForm';
import { TodoFilter } from './components/TodoFilter';
import { TodoList } from './components/TodoList';

function App() {
  const { todos, clearCompleted } = useTodos();
  const [filter, setFilter] = useState('all');

  // Вычисляем отфильтрованный список (правильная логика из методички)
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Счетчик активных задач
  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="todo-app">
      <h1 className="app-title">Мои задачи</h1>
      
      <TodoForm />
      
      <TodoFilter 
        filter={filter} 
        setFilter={setFilter} 
        clearCompleted={clearCompleted}
        hasCompleted={hasCompleted}
      />
      
      {/* Счетчик из доп. заданий */}
      <div style={{ marginBottom: '15px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Осталось выполнить: <strong>{activeCount}</strong>
      </div>

      <TodoList todos={filteredTodos} />
    </div>
  );
}

export default App;