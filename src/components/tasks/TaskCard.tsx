import { Task } from '@/types';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';


interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  isDragging?: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, isDragging }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        boxShadow: isDragging ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}
      whileHover={{ 
        y: -2,
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
      }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`
        bg-gray-700 rounded-lg p-4 cursor-pointer border border-gray-600
        ${isDragging ? 'rotate-3 opacity-80' : ''}
        hover:bg-gray-600 transition-all duration-200
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-white text-sm line-clamp-2 flex-1">
          {task.title}
        </h3>
        <PriorityBadge priority={task.priority} />
      </div>
      
      <p className="text-gray-300 text-xs mb-3 line-clamp-2">
        {task.description}
      </p>
      
      <div className="flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center space-x-1">
          <User size={12} />
          <span className="max-w-20 truncate">{task.assignee}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Calendar size={12} />
          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
        </div>
      </div>
    </motion.div>
  );
};