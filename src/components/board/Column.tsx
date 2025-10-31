import { Column as ColumnType, Task } from '@/types';
import { SortableTaskCard } from '@/components/tasks/SortableTaskCard';
import { useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export const Column: React.FC<ColumnProps> = ({ 
  column, 
  tasks, 
  onTaskClick
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        bg-gray-800 rounded-lg p-4 w-80 flex flex-col border-2
        ${isOver ? 'border-blue-500 bg-blue-500/10' : 'border-transparent'}
        transition-all duration-200
      `}
    >
      <h2 className="font-bold text-lg text-white mb-4 px-2">
        {column.title} 
        <span className="ml-2 bg-gray-700 text-gray-300 rounded-full px-2 py-1 text-xs">
          {tasks.length}
        </span>
      </h2>
      
      <div
        ref={setNodeRef}
        className="flex-1 overflow-y-auto space-y-3 min-h-[200px]"
      >
        {tasks.map((task) => (
          <SortableTaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskClick?.(task)}
          />
        ))}
        {tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 text-center py-8 text-sm border-2 border-dashed border-gray-600 rounded-lg"
          >
            Drop tasks here
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
