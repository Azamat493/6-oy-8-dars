import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, editTodo, toggleTodo } from "../store/todoSlice";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();
  const [isEdit, setIsEdit] = useState(false);
  const [value, setValue] = useState(todo.title);

  const handleSave = () => {
    if (!value.trim()) return;
    dispatch(editTodo({ id: todo.id, title: value }));
    setIsEdit(false);
  };

  return (
    <div className="flex items-center justify-between bg-gray-50 p-3 mb-2 rounded shadow-sm hover:bg-gray-100 transition-colors">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.checked}
          onChange={() => dispatch(toggleTodo(todo.id))}
        />
        {!isEdit ? (
          <p className={todo.checked ? "line-through" : ""}>{todo.title}</p>
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        )}
      </div>
      <div className="flex gap-2">
        {!isEdit ? (
          <button
            onClick={() => setIsEdit(true)}
            className="text-sm text-yellow-600 hover:underline"
          >
            Edit
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="text-sm text-green-600 hover:underline"
          >
            Save
          </button>
        )}
        <button
          onClick={() => dispatch(deleteTodo(todo.id))}
          className="text-sm text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
