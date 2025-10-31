import { Comment } from '@/types';

export interface CommentCreateData {
  taskId: string;
  author: string;
  content: string;
}

export interface UseCommentsReturn {
  comments: Comment[];
  getCommentsByTaskId: (taskId: string) => Comment[];
  addComment: (commentData: CommentCreateData) => void;
  deleteComment: (commentId: string) => void;
  updateComment: (commentId: string, content: string) => void;
}