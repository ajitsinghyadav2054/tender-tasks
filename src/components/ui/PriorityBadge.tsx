import { Priority } from '@/types';
import { cn } from '@/utils/cn';

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ 
  priority, 
  className 
}) => {
  const priorityConfig = {
    low: { label: 'Low', className: 'bg-green-500/20 text-green-300' },
    medium: { label: 'Medium', className: 'bg-yellow-500/20 text-yellow-300' },
    high: { label: 'High', className: 'bg-red-500/20 text-red-300' },
  };

  const config = priorityConfig[priority];

  return (
    <span
      className={cn(
        'px-2 py-1 rounded-full text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
};