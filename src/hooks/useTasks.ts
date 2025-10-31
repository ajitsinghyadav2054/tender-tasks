import { useState, useCallback } from 'react';
import { Task, Status } from '@/types';

interface UseTasksReturn {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  updateTaskStatus: (taskId: string, newStatus: Status) => void;
  moveTask: (taskId: string, fromStatus: Status, toStatus: Status) => void;
}

/**
 * Custom hook for managing task state and moving tasks between columns
 */
export const useTasks = (initialTasks: Task[]): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Update the status of a specific task
  const updateTaskStatus = useCallback((taskId: string, newStatus: Status) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }, []);

  // Move a task between columns (from one status to another)
  const moveTask = useCallback(
    (taskId: string, fromStatus: Status, toStatus: Status) => {
      if (fromStatus !== toStatus) {
        updateTaskStatus(taskId, toStatus);
      }
    },
    [updateTaskStatus]
  );

  return {
    tasks,
    setTasks,
    updateTaskStatus,
    moveTask,
  };
};
