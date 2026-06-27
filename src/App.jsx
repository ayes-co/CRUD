import { useState } from 'react'
import './App.css'
import heroLogo from './assets/hero.png'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }])
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="app-shell">
      <div className="app-card">
        <div className="app-header">
          <img src={heroLogo} alt="Todo app logo" className="app-logo" />
          <div>
            <h1>Todo Flow</h1>
            <p>Keep your tasks clear, simple, and beautifully organized.</p>
          </div>
        </div>

        <div className="app-stats">
          <span>{completedCount}/{todos.length} completed</span>
        </div>

        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
      </div>
    </div>
  )
}

export default App
