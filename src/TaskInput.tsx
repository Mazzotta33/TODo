// src/components/TaskInput.tsx
import React, { useState } from 'react';

interface TaskInputProps {
    onAddTask: (text: string) => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
    const [inputText, setInputText] = useState('');

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && inputText.trim() !== '') {
            onAddTask(inputText.trim());
            setInputText('');
        }
    };

    return (
        <div className="p-4">
            <input
                type="text"
                placeholder="Что нужно сделать?"
                className="w-full p-2 border-none focus:outline-none"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
            />
        </div>
    );
};

export default TaskInput;