import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { fetchUsers } from './usersSlice'
import './UsersPanel.css'

/** 5. UI: dispatch(thunk) и чтение state через селекторы */
export function UsersPanel() {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector((s) => s.users)

  return (
    <section className="users-panel">
      <h2 className="users-title">Пользователи (пример запроса)</h2>
      <button
        type="button"
        className="btn btn-primary users-load"
        disabled={status === 'loading'}
        onClick={() => {
          void dispatch(fetchUsers())
        }}
      >
        {status === 'loading' ? 'Загрузка…' : 'Загрузить пользователей'}
      </button>

      {error ? <p className="users-error">{error}</p> : null}

      {status === 'succeeded' && items.length > 0 ? (
        <ul className="users-list">
          {items.map((u) => (
            <li key={u.id} className="users-item">
              <span className="users-name">{u.name}</span>
              <span className="users-email">{u.email}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
