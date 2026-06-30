import './App.css';
import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:8000/todos/';

export function App() {
  const [todos, setTodos] = useState([]);
  const [description, setDescription] = useState('');

  // Load the todos from the backend.
  const fetchTodos = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setTodos(data);
  };

  // Fetch the list once when the page loads.
  useEffect(() => {
    fetchTodos();
  }, []);

  // Create a todo, then refresh the list.
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!description.trim()) {
      return;
    }

    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description }),
    });

    setDescription('');
    fetchTodos();
  };

  return (
    <div className="App">
      <div>
        <h1>List of TODOs</h1>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.description}</li>
          ))}
        </ul>
      </div>
      <div>
        <h1>Create a ToDo</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="todo">ToDo: </label>
            <input
              id="todo"
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>
          <div style={{ marginTop: '5px' }}>
            <button type="submit">Add ToDo!</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
