import React from "react";
import { useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

const App = () => {
  const todos = useSelector((state) => state.todos.todos);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">My Todo App</h1>
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <AddTodo />
        <TodoList todos={todos} />
      </div>
    </div>
  );
};

export default App;
