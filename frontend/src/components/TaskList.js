import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({tasks, onUpdate, onDelete}){
  if(!tasks || tasks.length===0) return <div className="card">No tasks yet</div>;
  return (
    <div className="card">
      {tasks.map(t=> <TaskItem key={t._id} task={t} onUpdate={onUpdate} onDelete={onDelete} />)}
    </div>
  );
}
