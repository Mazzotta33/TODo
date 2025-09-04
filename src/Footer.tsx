// src/components/Footer.tsx
import React from 'react';
import type { FilterType } from './types';

interface FooterProps {
    itemsLeft: number;
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    onClearCompleted: () => void;
}

const Footer: React.FC<FooterProps> = ({ itemsLeft, currentFilter, onFilterChange, onClearCompleted }) => {
    const filterButtonClass = (filter: FilterType) =>
        `mx-1 p-1 cursor-pointer hover:border-b-2 hover:border-red-400 ${currentFilter === filter ? 'border-b-2 border-red-400' : ''}`;

    return (
        <div className="flex justify-between items-center p-4 text-gray-500 text-sm">
            <span>{itemsLeft} items left</span>
            <div className="flex">
        <span
            className={filterButtonClass('all')}
            onClick={() => onFilterChange('all')}
        >
          All
        </span>
                <span
                    className={filterButtonClass('active')}
                    onClick={() => onFilterChange('active')}
                >
          Active
        </span>
                <span
                    className={filterButtonClass('completed')}
                    onClick={() => onFilterChange('completed')}
                >
          Completed
        </span>
            </div>
            <span className="cursor-pointer hover:underline" onClick={onClearCompleted}>
        Clear completed
      </span>
        </div>
    );
};

export default Footer;