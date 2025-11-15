import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://127.0.0.1:8000/api/tasks/';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [editingTask, setEditingTask] = useState(null); // Stores the task being edited
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError("Failed to fetch tasks.");
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    setError(null);
    if (!newTaskTitle.trim()) {
      alert("Task title cannot be empty.");
      return;
    }
    try {
      const response = await axios.post(API_URL, {
        title: newTaskTitle,
        description: newTaskDescription,
      });
      setTasks([...tasks, response.data]);
      setNewTaskTitle('');
      setNewTaskDescription('');
    } catch (err) {
      console.error("Error creating task:", err);
      setError("Failed to create task.");
    }
  };

  const updateTask = async (id) => {
    setError(null);
    if (!editTitle.trim()) {
      alert("Task title cannot be empty.");
      return;
    }
    try {
      const response = await axios.put(`${API_URL}${id}/`, {
        title: editTitle,
        description: editDescription,
      });
      setTasks(tasks.map(task => (task.id === id ? response.data : task)));
      setEditingTask(null); // Exit editing mode
      setEditTitle('');
      setEditDescription('');
    } catch (err) {
      console.error("Error updating task:", err);
      setError("Failed to update task.");
    }
  };

  const toggleTaskCompleted = async (id, currentCompletedStatus) => {
    setError(null);
    try {
      const response = await axios.patch(`${API_URL}${id}/toggle_completed/`, {
        completed: !currentCompletedStatus,
      });
      setTasks(tasks.map(task => (task.id === id ? response.data : task)));
    } catch (err) {
      console.error("Error toggling task completion:", err);
      setError("Failed to toggle task completion status.");
    }
  };

  const deleteTask = async (id) => {
    setError(null);
    try {
      await axios.delete(`${API_URL}${id}/`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
      setError("Failed to delete task.");
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || ''); // Handle null description
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditTitle('');
    setEditDescription('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Task Manager</h1>
      </header>
      <main>
        <h2>Add New Task</h2>
        <form onSubmit={createTask} className="task-form">
          <input
            type="text"
            placeholder="Task Title"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Task Description (optional)"
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
          ></textarea>
          <button type="submit">Add Task</button>
        </form>

        {loading && <p className="loading-message">Loading tasks...</p>}
        {error && <p className="error-message">Error: {error}</p>}

        <h2>Your Tasks</h2>
        <ul className="task-list">
          {tasks.length === 0 && !loading && !error && <p>No tasks yet. Add one above!</p>}
          {tasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              {editingTask === task.id ? (
                // Edit form
                <div className="task-title-description">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    required
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  ></textarea>
                  <div className="task-actions">
                    <button className="edit-btn" onClick={() => updateTask(task.id)}>Save</button>
                    <button className="delete-btn" onClick={handleCancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                // Display task
                <>
                  <div className="task-title-description">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && <p className="task-description">{task.description}</p>}
                  </div>
                  <div className="task-actions">
                    <button className="edit-btn" onClick={() => handleEditClick(task)}>Edit</button>
                    <button
                      className="toggle-complete-btn"
                      onClick={() => toggleTaskCompleted(task.id, task.completed)}
                    >
                      {task.completed ? 'Unmark' : 'Complete'}
                    </button>
                    <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

export default App;