// src/App.tsx
import { useState, useMemo } from 'react';
import type { Task, FilterType } from './types';
import TaskInput from './TaskInput';
import TaskItem from './TaskItem';
import Footer from './Footer';

function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<FilterType>('all');

    const handleAddTask = (text: string) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            text,
            completed: false,
        };
        setTasks([...tasks, newTask]);
    };

    const handleToggleCompleted = (id: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleClearCompleted = () => {
        setTasks(tasks.filter(task => !task.completed));
    };

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);

    const activeTasksCount = useMemo(() => tasks.filter(task => !task.completed).length, [tasks]);

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
            <div className="w-full max-w-xl bg-white rounded-lg shadow-lg">
                <h1 className="text-6xl font-extralight text-center text-red-300 py-6">
                    todos
                </h1>
                <TaskInput onAddTask={handleAddTask} />
                {filteredTasks.map(task => (
                    <TaskItem key={task.id} task={task} onToggleCompleted={handleToggleCompleted} />
                ))}
                <Footer
                    itemsLeft={activeTasksCount}
                    currentFilter={filter}
                    onFilterChange={setFilter}
                    onClearCompleted={handleClearCompleted}
                />
            </div>
        </div>
    );
}

export default App;