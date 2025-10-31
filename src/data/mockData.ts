import { Task, Column, Comment } from '@/types';

export const columns: Column[] = [
  { id: 'not-started', title: 'Not Started' },
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
];

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Design Homepage',
    description:
      'Create wireframes and mockups for the homepage with modern UI components and responsive design. Ensure accessibility standards are met and the design is consistent with our brand guidelines.',
    assignee: 'Alice Johnson',
    priority: 'high',
    dueDate: '2024-02-15',
    status: 'not-started',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Setup API Documentation',
    description:
      'Create comprehensive API documentation using Swagger or Postman. Include authentication details, endpoint responses, and example requests for each route.',
    assignee: 'Michael Brown',
    priority: 'medium',
    dueDate: '2024-02-20',
    status: 'not-started',
    createdAt: '2024-01-16T09:30:00Z',
    updatedAt: '2024-01-16T09:30:00Z',
  },
];

export const initialComments: Comment[] = [
  {
    id: '1',
    taskId: '2',
    author: 'Bob Smith',
    content:
      "I've started setting up the database schema. The initial tables are created.",
    timestamp: '2024-01-20T14:30:00Z',
  },
  {
    id: '2',
    taskId: '2',
    author: 'Project Manager',
    content:
      'Great progress! Make sure to include indexes for better performance.',
    timestamp: '2024-01-20T15:45:00Z',
  },
  {
    id: '3',
    taskId: '4',
    author: 'David Wilson',
    content: 'Authentication system is complete and ready for testing.',
    timestamp: '2024-01-18T11:20:00Z',
  },
];
