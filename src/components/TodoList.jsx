import TodoItem from './TodoItem'

export default function TodoList({ todos, onDelete, onToggle }) {
  return (
    <div className="todo-list-wrapper">
      {todos.length === 0 ? (
        <div className="empty-state">No todos yet. Add your first task above.</div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </div>
  )
}
