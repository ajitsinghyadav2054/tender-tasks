'use client';

import { useState } from 'react';
import { Task, Column as ColumnType } from '@/types';
import { columns as initialColumns } from '@/data/mockData';
import { Column } from '@/components/board/Column';

interface BoardProps {
  initialTasks: Task[];
}

export const Board: React.FC<BoardProps> = ({ initialTasks }) => {
  const [tasks] = useState<Task[]>(initialTasks);
  const [columns] = useState<ColumnType[]>(initialColumns);

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task);
    // Will be implemented in Level 3
  };

  const getTasksByStatus = (status: ColumnType['id']) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Tender Tasks</h1>
      
      <div className="flex space-x-6 overflow-x-auto pb-6">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={getTasksByStatus(column.id)}
            onTaskClick={handleTaskClick}
          />
        ))}
      </div>
    </div>
  );
};