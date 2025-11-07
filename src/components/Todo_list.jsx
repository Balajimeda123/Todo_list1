import React, { useState, useEffect } from "react";
import axios from "axios";
import { MdDeleteOutline } from "react-icons/md";
import { MdOutlineModeEdit } from "react-icons/md";
import "animate.css";
import App from "./Toggle";
const Todo_list = () => {
  const [todos, setTodos] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });
  const [editId, setEditId] = useState(null);

  const getTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/todos/${editId}`, formData);
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/api/todos", formData);
      }
      setFormData({ title: "", description: "", status: "Pending" });
      getTodos();
    } catch (error) {
      console.error("Error saving todo:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      getTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const handleEdit = (todo) => {
    setEditId(todo._id);
    setFormData({
      title: todo.title,
      description: todo.description,
      status: todo.status,
    });
  };

  return (
    <div className="todo-container">
      <h1 className="animate__animated  animate__fadeIn">Todo List</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          rows="3"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        ></textarea>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button type="submit">{editId ? "Update Todo" : "Add Todo"}</button>
      </form>
      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo._id} className="todo-item">
            <h3>{todo.title}</h3>
            <p>{todo.description}</p>
            <p className="status">Status: {todo.status}</p>
            <div className="actions">
              <button className="edit" onClick={() => handleEdit(todo)}>
                <span>
                  <MdOutlineModeEdit />
                </span>
              </button>
              <button className="delete" onClick={() => handleDelete(todo._id)}>
                <span>
                  <MdDeleteOutline />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo_list;
