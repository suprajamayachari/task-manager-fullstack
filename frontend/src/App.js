import React, { useEffect, useState } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import * as api from './api';

function App(){
  const [tasks,setTasks] = useState([]);
  const [q,setQ] = useState('');
  const [statusFilter,setStatusFilter] = useState('');

  const load = async () => {
    const params = {};
    if(q) params.q = q;
    if(statusFilter) params.status = statusFilter;
    const data = await api.fetchTasks(params);
    setTasks(data);
  };

  useEffect(()=>{ load(); },[]);

  const handleCreate = async (payload)=>{
    await api.createTask(payload);
    load();
  };
  const handleUpdate = async (id, payload)=>{
    await api.updateTask(id, payload);
    load();
  };
  const handleDelete = async (id)=>{
    if(!window.confirm('Delete task?')) return;
    await api.deleteTask(id);
    load();
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Task Manager</h2>
        <div className="small">React + Express + MongoDB</div>
      </div>

      <TaskForm onCreate={handleCreate} />

      <div className="card" style={{display:'flex',gap:8,alignItems:'center'}}>
        <input placeholder="Search tasks..." value={q} onChange={e=>setQ(e.target.value)} style={{flex:1,padding:8}} />
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} style={{padding:8}}>
          <option value="">All statuses</option>
          <option value="pending">pending</option>
          <option value="in progress">in progress</option>
          <option value="completed">completed</option>
        </select>
        <button className="button" onClick={load}>Search / Refresh</button>
      </div>

      <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
}

export default App;
