import React from 'react';
import Todo from './Todo';

function TodoContainer({ todos, deleteTodo }) {
  return (
    <div className='container'>
      {todos.map((todo, index) => (
        <Todo 
          key={index}              // 🔑 Add key prop for React to track list items
          todo={todo} 
          index={index}            // ✅ This index is passed per item
          deleteTodo={deleteTodo}  // ✅ Correctly passing the delete function
        />
      ))}
    </div>
  );
}

export default TodoContainer;
