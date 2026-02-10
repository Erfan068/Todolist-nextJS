"use client";
import { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Write Code 💻", done: false },
    { id: 2, text: "Go to Work ⚒️", done: false },
    { id: 3, text: "Get Coffee ☕☕☕", done: false },
    { id: 4, text: "Wave hello! 👋", done: false },
  ]);

  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: newTodo, done: false }]);
    setNewTodo("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800">
      <div className="bg-yellow-200 w-96 rounded-xl shadow-lg p-4">
        <h1 className="bg-black text-2xl font-bold text-center mb-4">Next Todos</h1>
        <div className="flex mb-4">
          <input
            type="text"
            placeholder="New Todo"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            className="flex-grow border rounded-l px-2 py-1 bg-black"
          />
          <button
            onClick={addTodo}
            className="bg-green-600 text-white px-3 py-1 rounded-r"
          >
            Submit
          </button>
        </div>

        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-black rounded p-2 mb-2"
            >
              <span
                className={`flex-1 ${
                  todo.done ? "line-through text-gray-500" : ""
                }`}
              >
                {todo.text}
              </span>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                className="mr-2"
              />
              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500 text-white rounded-full px-2 py-1"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
