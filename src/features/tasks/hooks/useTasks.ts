import { useState, useCallback, useMemo } from 'react';
import { Task, Status } from '@/types';
import { UseTasksReturn, TaskCreateData, TaskUpdateData } from '../types/task';

/**
 * Custom hook for managing tasks state and operations
 * Provides CRUD operations and filtering capabilities
 */
export const useTasks = (initialTasks: Task[]): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Get task by ID with memoization
  const getTaskById = useCallback((id: string): Task | undefined => {
    return tasks.find(task => task.id === id);
  }, [tasks]);

  // Update task with optimistic updates
  const updateTask = useCallback((id: string, updates: TaskUpdateData) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  }, []);

  // Move task to different status column
  const moveTask = useCallback(
    (taskId: string, newStatus: Status) => {
      updateTask(taskId, { status: newStatus });
    },
    [updateTask]
  );

  // Add new task with generated ID and timestamps
  const addTask = useCallback((taskData: TaskCreateData) => {
    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  }, []);

  // Delete task by ID
  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  // Get tasks filtered by status with memoization
  const getTasksByStatus = useCallback(
    (status: Status) => tasks.filter(task => task.status === status),
    [tasks]
  );

  // ✅ Return `setTasks` to satisfy UseTasksReturn
  return useMemo(
    () => ({
      tasks,
      setTasks, // 👈 Fix added here
      getTaskById,
      updateTask,
      moveTask,
      addTask,
      deleteTask,
      getTasksByStatus,
    }),
    [tasks, getTaskById, updateTask, moveTask, addTask, deleteTask, getTasksByStatus]
  );
};
