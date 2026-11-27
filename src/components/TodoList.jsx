import React from 'react';
import { TodoItem } from './TodoItem';

export const TodoList = ({ todos }) => {
  if (todos.length === 0) {
    return <div className="empty-state">Задач пока нет</div>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};