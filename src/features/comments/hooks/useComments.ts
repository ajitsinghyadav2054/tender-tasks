import { useState, useCallback, useMemo } from 'react';
import { Comment } from '@/types';
import { initialComments } from '@/data/mockData';
import { UseCommentsReturn, CommentCreateData } from '../types/comment';

/**
 * Custom hook for managing comments state and operations
 * Provides comment CRUD operations and task-specific filtering
 */
export const useComments = (initialCommentsData: Comment[] = initialComments): UseCommentsReturn => {
  const [comments, setComments] = useState<Comment[]>(initialCommentsData);

  // Get comments for a specific task
  const getCommentsByTaskId = useCallback((taskId: string) => {
    return comments
      .filter(comment => comment.taskId === taskId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  }, [comments]);

  // Add new comment
  const addComment = useCallback((commentData: CommentCreateData) => {
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      ...commentData,
      timestamp: new Date().toISOString(),
    };
    setComments(prev => [...prev, newComment]);
  }, []);

  // Delete comment by ID
  const deleteComment = useCallback((commentId: string) => {
    setComments(prev => prev.filter(comment => comment.id !== commentId));
  }, []);

  // Update comment content
  const updateComment = useCallback((commentId: string, content: string) => {
    setComments(prev => prev.map(comment =>
      comment.id === commentId
        ? { ...comment, content, timestamp: new Date().toISOString() }
        : comment
    ));
  }, []);

  return useMemo(() => ({
    comments,
    getCommentsByTaskId,
    addComment,
    deleteComment,
    updateComment,
  }), [comments, getCommentsByTaskId, addComment, deleteComment, updateComment]);
};