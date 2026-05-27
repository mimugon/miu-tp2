import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function TodoList({ session }) {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
    setTasks(data || [])
  }

  const addTask = async (e) => {
    e.preventDefault()
    if (!newTask.trim()) return
    await supabase.from('tasks').insert({
      title: newTask,
      user_id: session.user.id
    })
    setNewTask('')
    fetchTasks()
  }

  const toggleTask = async (task) => {
    await supabase
      .from('tasks')
      .update({ completed: !task.completed })
      .eq('id', task.id)
    fetchTasks()
  }

  const deleteTask = async (id) => {
    await supabase.from('tasks').delete().eq('id', id)
    fetchTasks()
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>📝 Mis Tareas</h1>
        <button onClick={handleLogout} className="logout-btn">Cerrar sesión</button>
      </div>

      <form onSubmit={addTask} className="add-task-form">
        <input
          type="text"
          placeholder="Nueva tarea..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <span onClick={() => toggleTask(task)}>{task.title}</span>
            <button onClick={() => deleteTask(task.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  )
}