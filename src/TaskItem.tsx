// src/components/TaskItem.tsx
import React from 'react';
import type { Task } from './types.ts';

interface TaskItemProps {
    task: Task;
    onToggleCompleted: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleCompleted }) => {
    const handleToggle = () => {
        onToggleCompleted(task.id);
    };

    return (
        <div className="flex items-center px-4 py-3 border-b border-gray-200">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={handleToggle}
                className="form-checkbox text-green-500 w-5 h-5"
            />
            <p className={`ml-4 text-lg ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {task.text}
            </p>
        </div>
    );
};

export default TaskItem;