import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:8080/tasks'

const columns = [
  { status: 'todo', title: 'A Fazer' },
  { status: 'progress', title: 'Em Progresso' },
  { status: 'done', title: 'Concluídas' },
]

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ title: '', description: '' })
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)

  async function loadTasks() {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Não foi possível carregar as tarefas.')
      setTasks(await response.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  async function saveTask(event) {
    event.preventDefault()
    if (!form.title.trim()) return

    try {
      setSaving(true)
      setError('')
      const isEditing = Boolean(editing)
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        status: isEditing ? editing.status : 'todo',
      }

      const response = await fetch(isEditing ? `${API_URL}/${editing.id}` : API_URL, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'Erro ao salvar a tarefa.')
      }

      const saved = await response.json()
      setTasks(current => isEditing
        ? current.map(task => task.id === saved.id ? saved : task)
        : [...current, saved]
      )
      setForm({ title: '', description: '' })
      setEditing(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function moveTask(task, status) {
    if (task.status === status) return
    try {
      setError('')
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, status }),
      })
      if (!response.ok) throw new Error('Erro ao mover a tarefa.')
      const updated = await response.json()
      setTasks(current => current.map(item => item.id === updated.id ? updated : item))
    } catch (err) {
      setError(err.message)
    }
  }

  async function deleteTask(id) {
    if (!window.confirm('Excluir esta tarefa?')) return
    try {
      setError('')
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Erro ao excluir a tarefa.')
      setTasks(current => current.filter(task => task.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  function startEdit(task) {
    setEditing(task)
    setForm({ title: task.title, description: task.description || '' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="container">
      <header>
        <div>
          <p className="eyebrow">MVP</p>
          <h1>Kanban de Tarefas</h1>
          <p className="subtitle">Organize suas tarefas de forma simples.</p>
        </div>
      </header>

      <form className="task-form" onSubmit={saveTask}>
        <h2>{editing ? 'Editar tarefa' : 'Nova tarefa'}</h2>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          placeholder="Título *"
          required
        />
        <textarea
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          placeholder="Descrição (opcional)"
          rows="3"
        />
        <div className="form-actions">
          <button disabled={saving}>{saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Adicionar tarefa'}</button>
          {editing && (
            <button type="button" className="secondary" onClick={() => {
              setEditing(null)
              setForm({ title: '', description: '' })
            }}>Cancelar</button>
          )}
        </div>
      </form>

      {error && <div className="error" role="alert">{error}</div>}
      {loading ? (
        <div className="loading">Carregando tarefas...</div>
      ) : (
        <section className="board">
          {columns.map(column => (
            <div className="column" key={column.status}>
              <div className="column-title">
                <h2>{column.title}</h2>
                <span>{tasks.filter(task => task.status === column.status).length}</span>
              </div>
              <div className="cards">
                {tasks.filter(task => task.status === column.status).map(task => (
                  <article className="card" key={task.id}>
                    <h3>{task.title}</h3>
                    {task.description && <p>{task.description}</p>}
                    <div className="card-actions">
                      <select value={task.status} onChange={e => moveTask(task, e.target.value)} aria-label={`Mover ${task.title}`}>
                        {columns.map(option => <option key={option.status} value={option.status}>{option.title}</option>)}
                      </select>
                      <button className="small" onClick={() => startEdit(task)}>Editar</button>
                      <button className="small danger" onClick={() => deleteTask(task.id)}>Excluir</button>
                    </div>
                  </article>
                ))}
                {tasks.filter(task => task.status === column.status).length === 0 && (
                  <div className="empty">Nenhuma tarefa aqui.</div>
                )}
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  )
}

export default App
