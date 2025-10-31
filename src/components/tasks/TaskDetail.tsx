import { Task, Comment } from '@/types';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { CommentSection } from './CommentSection';
import { Calendar, User, Clock, Edit3 } from 'lucide-react';
import { format } from 'date-fns';
import {Button} from "../ui/Button";
interface TaskDetailProps {
  task: Task;
  comments: Comment[];
  onAddComment: (content: string) => void;
  onUpdateTask?: (updates: Partial<Task>) => void;
  onClose: () => void;
}

export const TaskDetail: React.FC<TaskDetailProps> = ({
  task,
  comments,
  onAddComment,
  onUpdateTask,
  onClose,
}) => {
  const handleAddComment = (content: string) => {
    onAddComment(content);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Task Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-2">
              {task.title}
            </h1>
            <div className="flex items-center space-x-4">
              <PriorityBadge priority={task.priority} />
              <span className={`
                px-2 py-1 rounded-full text-xs font-medium
                ${task.status === 'done' ? 'bg-green-500/20 text-green-300' : 
                  task.status === 'in-progress' ? 'bg-blue-500/20 text-blue-300' :
                  task.status === 'todo' ? 'bg-yellow-500/20 text-yellow-300' :
                  'bg-gray-500/20 text-gray-300'}
              `}>
                {task.status.replace('-', ' ').toUpperCase()}
              </span>
            </div>
          </div>
          {onUpdateTask && (
            <Button
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Edit3 size={16} />
              <span>Edit</span>
            </Button>
          )}
        </div>

        {/* Task Meta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-3 text-gray-300">
            <User size={16} className="text-gray-400" />
            <div>
              <div className="text-gray-400 text-xs">Assignee</div>
              <div>{task.assignee}</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gray-300">
            <Calendar size={16} className="text-gray-400" />
            <div>
              <div className="text-gray-400 text-xs">Due Date</div>
              <div>{format(new Date(task.dueDate), 'MMM dd, yyyy')}</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gray-300">
            <Clock size={16} className="text-gray-400" />
            <div>
              <div className="text-gray-400 text-xs">Created</div>
              <div>{format(new Date(task.createdAt), 'MMM dd, yyyy')}</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gray-300">
            <Clock size={16} className="text-gray-400" />
            <div>
              <div className="text-gray-400 text-xs">Last Updated</div>
              <div>{format(new Date(task.updatedAt), 'MMM dd, yyyy')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Description</h3>
        <p className="text-gray-300 bg-gray-700 rounded-lg p-4">
          {task.description || 'No description provided.'}
        </p>
      </div>

      {/* Comments */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Comments ({comments.length})
        </h3>
        <CommentSection
          comments={comments}
          onAddComment={handleAddComment}
          taskId={task.id}
        />
      </div>
    </div>
  );
};