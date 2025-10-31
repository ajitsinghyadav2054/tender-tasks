import { Task, Status } from '@/types';

export interface TaskCreateData {
  title: string;
  description: string;
  assignee: string;
  priority: Task['priority'];
  dueDate: string;
  status: Status;
}

export interface TaskUpdateData {
  title?: string;
  description?: string;
  assignee?: string;
  priority?: Task['priority'];
  dueDate?: string;
  status?: Status;
}

export interface TaskFilters {
  status?: Status;
  priority?: Task['priority'];
  assignee?: string;
}

// Custom hooks return types
export interface UseTasksReturn {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>; // ✅ Add this line
  getTaskById: (id: string) => Task | undefined;
  updateTask: (id: string, updates: TaskUpdateData) => void;
  moveTask: (taskId: string, newStatus: Status) => void;
  addTask: (taskData: TaskCreateData) => void;
  deleteTask: (id: string) => void;
  getTasksByStatus: (status: Status) => Task[];
}