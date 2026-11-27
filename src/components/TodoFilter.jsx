import React from 'react';

export const TodoFilter = ({ filter, setFilter, clearCompleted, hasCompleted }) => {
  return (
    <div className="todo-filters">
      <button 
        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        onClick={() => setFilter('all')}
      >
        Все
      </button>
      <button 
        className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        onClick={() => setFilter('active')}
      >
        Активные
      </button>
      <button 
        className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        onClick={() => setFilter('completed')}
      >
        Выполненные
      </button>
      {hasCompleted && (
        <button 
          className="filter-btn" 
          onClick={clearCompleted}
          style={{ color: '#ef4444', marginLeft: 'auto' }}
        >
          Очистить выполненные
        </button>
      )}
    </div>
  );
};