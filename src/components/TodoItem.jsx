import React, { useState } from 'react';
import { useTodos } from '../context/TodoContext';

export const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editText.trim()) {
      editTodo(todo.id, editText);
    } else {
      setEditText(todo.text); // Откат, если пусто
    }
    setIsEditing(false);
  };

  const handleBlur = () => {
    handleEditSubmit({ preventDefault: () => {} });
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      
      {isEditing ? (
        <form onSubmit={handleEditSubmit} style={{ flexGrow: 1 }}>
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleBlur}
            autoFocus
          />
        </form>
      ) : (
        <span 
          className="todo-text" 
          onDoubleClick={handleDoubleClick}
          title="Двойной клик для редактирования"
        >
          {todo.text}
        </span>
      )}
      
      <button 
        className="btn-delete" 
        onClick={() => deleteTodo(todo.id)}
        title="Удалить"
      >
        ✕
      </button>
    </li>
  );
};