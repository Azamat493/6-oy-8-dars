import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, editTodo, toggleTodo } from "../store/todoSlice";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  const [isEdit, setIsEdit] = useState(false);
  const [value, setValue] = useState(todo.title);

  const handleSave = () => {
    if (!value.trim()) return;

    dispatch(
      editTodo({
        id: todo.id,
        title: value,
      })
    );

    setIsEdit(false);
  };

  return (
    <div className="flex gap-4 items-center">
      <input
        type="checkbox"
        checked={todo.checked}
        onChange={() => dispatch(toggleTodo(todo.id))}
      />

      {!isEdit ? (
        <p
          style={{ width: "300px" }}
          className={todo.checked ? "line-through" : ""}
        >
          {todo.title}
        </p>
      ) : (
        <input
          className="border w-[300px]"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      )}

      <button onClick={() => dispatch(deleteTodo(todo.id))}>delete</button>

      {!isEdit ? (
        <button onClick={() => setIsEdit(true)}>edit</button>
      ) : (
        <button onClick={handleSave}>save</button>
      )}
    </div>
  );
};

export default TodoItem;
