export type Priority = 'low' | 'medium' | 'high';
export type Status = 'not-started' | 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: Priority;
  dueDate: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface Column {
  id: Status;
  title: string;
}

export interface Comment {
  id: string;
  taskId: string;
  author: string;
  content: string;
  timestamp: string;
  avatar?: string;
}
