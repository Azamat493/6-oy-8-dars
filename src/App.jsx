import React from "react";
import { useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

const App = () => {
  const todos = useSelector((state) => state.todos.todos);

  return (
    <div className="p-4">
      <AddTodo />
      <TodoList todos={todos} />
    </div>
  );
};

export default App;
