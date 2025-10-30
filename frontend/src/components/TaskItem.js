import React from 'react';

export default function TaskItem({task, onUpdate, onDelete}){
  const changeStatus = e => onUpdate(task._id, { status: e.target.value });

  return (
    <div className="task-item">
      <div style={{flex:1}}>
        <div style={{display:'flex',gap:8,alignItems:'baseline'}}>
          <strong>{task.title}</strong>
          <span className="small">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : ''}</span>
          <span className="small">• {task.status}</span>
        </div>
        <div className="small">{task.description}</div>
      </div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <select className="status-select" value={task.status} onChange={changeStatus}>
          <option value="pending">pending</option>
          <option value="in progress">in progress</option>
          <option value="completed">completed</option>
        </select>
        <button className="button danger" onClick={()=>onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}
