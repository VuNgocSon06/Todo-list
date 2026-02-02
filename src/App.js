import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "🛒 Go to supermarket", done: false },
    { id: 2, text: "📚 Do my homework", done: true },
    { id: 3, text: "🎮 Play game", done: false },
  ]);

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) return;
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: editingText } : t)));
    setEditingId(null);
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "done") return t.done;
    if (filter === "progress") return !t.done;
    return true;
  });

  return (
    <div className="app">
      <h2 className="title">TO DO</h2>

      <div className="top">
        <input
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button className="create" onClick={addTodo}>Add</button>
      </div>

      <div className="filter">
        {["all", "progress", "done"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul className="list">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            {editingId === todo.id ? (
              <>
                <input
                  style={{ flex: 1, padding: "5px", borderRadius: "5px", border: "1px solid #ddd" }}
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveEdit(todo.id)}
                  autoFocus
                />
                <button className="btn save" onClick={() => saveEdit(todo.id)}>Save</button>
              </>
            ) : (
              <>
                <span onClick={() => setTodos(todos.map(t => t.id === todo.id ? {...t, done: !t.done} : t))}>
                  {todo.text}
                </span>
                <div className="actions">
                  <button className="btn edit" onClick={() => { setEditingId(todo.id); setEditingText(todo.text); }}>✏️</button>
                  <button className="btn delete" onClick={() => setTodos(todos.filter(t => t.id !== todo.id))}>🗑️</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;