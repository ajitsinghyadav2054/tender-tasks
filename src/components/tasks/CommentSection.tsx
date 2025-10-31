import { useState } from 'react';
import { Comment } from '@/types';
import { Button } from '@/components/ui/Button';
import { Send, User } from 'lucide-react';

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
  taskId: string;
}

// ✅ Custom date formatting function
function formatDate(timestamp: string | number | Date): string {
  const date = new Date(timestamp);

  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // months are 0-indexed
  const year = date.getFullYear();

  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  // Example: 31 Oct 2025, 19:45
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  return `${day} ${monthNames[date.getMonth()]} ${year}, ${hours}:${minutes}`;
}

export const CommentSection: React.FC<CommentSectionProps> = ({
  comments,
  onAddComment,
  taskId,
}) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Comment List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex space-x-3">
            <div className="shrink-0">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
            </div>
            <div className="flex-1 bg-gray-700 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-white text-sm">
                  {comment.author}
                </span>
                <span className="text-gray-400 text-xs">
                  {formatDate(comment.timestamp)}
                </span>
              </div>
              <p className="text-gray-300 text-sm">{comment.content}</p>
            </div>
          </div>
        ))}

        {comments.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No comments yet. Be the first to comment!
          </div>
        )}
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          rows={3}
          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={!newComment.trim()}
            className="flex items-center space-x-2"
          >
            <Send size={16} />
            <span>Comment</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
