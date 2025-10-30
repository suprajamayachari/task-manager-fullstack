import React, { useState } from 'react';

export default function TaskForm({ onCreate }){
  const [title,setTitle] = useState('');
  const [description,setDescription] = useState('');
  const [dueDate,setDueDate] = useState('');

  const submit = e => {
    e.preventDefault();
    if(!title.trim()) return alert('Title required');
    onCreate({ title, description, dueDate: dueDate || null });
    setTitle(''); setDescription(''); setDueDate('');
  };

  return (
    <form className="card" onSubmit={submit}>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        <input style={{flex:2,padding:8}} placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input style={{flex:3,padding:8}} placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        <input type="date" style={{padding:8}} value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button className="button" style={{background:'#2b7cff',color:'#fff'}}>Add Task</button>
      </div>
    </form>
  );
}
