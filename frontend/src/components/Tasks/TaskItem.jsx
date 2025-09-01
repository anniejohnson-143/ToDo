import React from 'react';
import './Tasks.css';

const TaskItem = ({ task, onEdit, onDelete, onToggle }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status === 'pending';

  return (
    <div className={`task-item ${task.status === 'completed' ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <h3 className={task.status === 'completed' ? 'completed' : ''}>
            {task.title}
          </h3>
          <div className="task-actions">
            <button
              onClick={() => onToggle(task._id)}
              className={`toggle-btn ${task.status === 'completed' ? 'completed' : ''}`}
              title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
            >
              {task.status === 'completed' ? '✅' : '⭕'}
            </button>
            <button
              onClick={() => onEdit(task)}
              className="edit-btn"
              title="Edit task"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="delete-btn"
              title="Delete task"
            >
              🗑️
            </button>
          </div>
        </div>

        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        <div className="task-meta">
          <div className="task-tags">
            {task.tags && task.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="task-info">
            <span className={`priority priority-${task.priority}`}>
              {task.priority}
            </span>
            
            {task.dueDate && (
              <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
            
            <span className={`status status-${task.status}`}>
              {task.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
