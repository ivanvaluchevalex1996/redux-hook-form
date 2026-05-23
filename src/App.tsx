import { useState } from 'react'
import { UsersPanel } from './features/users/UsersPanel'
import './App.css'

type Todo = {
  id: string
  text: string
  done: boolean
}

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState<Todo[]>([])

  const add = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, done: false },
    ])
    setText('')
  }

  const toggle = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  const remove = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Задачи</h1>
        <p className="subtitle">Простой список на React + TypeScript</p>
      </header>

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <input
          className="input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Новая задача…"
          aria-label="Текст задачи"
        />
        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="empty">Пока пусто — добавьте первую задачу.</p>
      ) : (
        <ul className="list">
          {todos.map((todo) => (
            <li key={todo.id} className="item">
              <label className="label">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggle(todo.id)}
                />
                <span className={todo.done ? 'text done' : 'text'}>
                  {todo.text}
                </span>
              </label>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => remove(todo.id)}
                aria-label="Удалить задачу"
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}

      <UsersPanel />
    </div>
  )
}

export default App
