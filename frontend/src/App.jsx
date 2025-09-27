import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { IoClose } from "react-icons/io5";
import { MdModeEditOutline, MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";

const App = () => {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const response = await axios.post("/api/todos", { text: newTodo });
    setTodos([...todos, response.data]);
    setNewTodo("");
  };
  const fetchTodos = async () => {
    const response = await axios.get("/api/todos");
    setTodos(response.data);
  };
  const startEditing = (todo) => {
    setEditingTodo(todo._id);
    setEditedText(todo.text);
  };
  const saveEdit = async (id) => {
    const response = await axios.patch(`/api/todos/${id}`, {
      text: editedText,
    });
    setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
    setEditingTodo(null);
  };
  const deleteTodo = async (id) => {
    await axios.delete(`/api/todos/${id}`);
    setTodos(todos.filter((todo) => todo._id !== id));
  };
  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t._id === id);
    const response = await axios.patch(`/api/todos/${id}`, {
      completed: !todo.completed,
    });
    setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
  };
  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from gray-50 to-gray-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <h1 className="text-center text-4xl font-bold text-gray-800 mb-8">
          Task Manager
        </h1>
        <form
          onSubmit={addTodo}
          className="flex items-center gap-2 shadow-sm border-2 border-gray-200 p-2 rounded-lg"
        >
          <input
            className="flex-1 outline-none px-3 py-2 text-gray-700 placeholder-gray-400"
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="what needs to be done?"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-md font-medium cursor-pointer"
          >
            Add Task
          </button>
        </form>
        <div className="mt-4">
          {todos.length === 0 ? (
            <div></div>
          ) : (
            <div className="flex flex-col gap-3">
              {todos.map((todo) => {
                return (
                  <div key={todo._id}>
                    {editingTodo === todo._id ? (
                      <div className="flex items-center gap-x-3">
                        <input
                          className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg outline-none focus:ring-2 focus: ring-blue-300 text-gray-700 shadow-inner"
                          type="text"
                          value={editedText}
                          onChange={(e) => setEditedText(e.target.value)}
                        />
                        <div className="flex gap-x-2">
                          <button
                            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer"
                            onClick={() => setEditingTodo(null)}
                          >
                            <IoClose />
                          </button>
                          <button
                            onClick={() => saveEdit(todo._id)}
                            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 cursor-pointer text-gray-700"
                          >
                            <MdOutlineDone />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-x-4 overflow-hidden">
                            <button
                              onClick={() => toggleTodo(todo._id)}
                              className={`h-6 w-6 border shrink-0 rounded-full flex items-center justify-center ${
                                todo.completed === true
                                  ? "bg-green-500 border-green-500"
                                  : "border-gray-300 hover:border-blue-400"
                              } `}
                            >
                              {todo.completed && <MdOutlineDone />}
                            </button>
                            <span className="text-gray-800 truncate font-medium">
                              {todo.text}
                            </span>
                          </div>
                          <div className="flex items-center gap-x-3">
                            <button
                              className="p-2 text-blue-500 hover:text-blue-700 rounded-lg hover:bg-blue-50 duration-200"
                              onClick={() => startEditing(todo)}
                            >
                              <MdModeEditOutline />{" "}
                            </button>
                            <button
                              onClick={() => deleteTodo(todo._id)}
                              className="p-2 text-red-500 hover:text-red-700 rounded-lg hover: bg-red-50 duration-200"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
