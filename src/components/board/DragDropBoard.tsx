'use client';

import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Task, Column as ColumnType } from '@/types';
import { columns as initialColumns } from '@/data/mockData';
import { Column } from '@/components/board/Column';
import { TaskCard } from '@/components/tasks/TaskCard';
import { TaskDetail } from '@/components/tasks/TaskDetail';
import { Modal } from '@/components/ui/Modal';
import { useTasks } from '@/features/tasks/hooks/useTasks';
import { useComments } from '@/features/comments/hooks/useComments';

interface DragDropBoardProps {
  initialTasks: Task[];
}

export const DragDropBoard: React.FC<DragDropBoardProps> = ({ initialTasks }) => {
  const { tasks, moveTask, setTasks, getTaskById } = useTasks(initialTasks);
  const { comments, getCommentsByTaskId, addComment } = useComments();
  const [columns] = useState<ColumnType[]>(initialColumns);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find(task => task.id === taskId);
    if (!activeTask) return;

    const overColumn = columns.find(column => column.id === overId);
    if (overColumn && activeTask.status !== overColumn.id) {
      moveTask(taskId, overColumn.id);
      return;
    }

    const overTask = tasks.find(task => task.id === overId);
    if (overTask && activeTask.status === overTask.status) {
      const columnTasks = tasks.filter(task => task.status === activeTask.status);
      const oldIndex = columnTasks.findIndex(task => task.id === taskId);
      const newIndex = columnTasks.findIndex(task => task.id === overId);

      if (oldIndex !== newIndex) {
        const newColumnTasks = arrayMove(columnTasks, oldIndex, newIndex);
        const otherTasks = tasks.filter(task => task.status !== activeTask.status);
        setTasks([...otherTasks, ...newColumnTasks]);
      }
    }
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };

  const handleCloseDetail = () => {
    setSelectedTask(null);
  };

  const handleAddComment = (content: string) => {
    if (selectedTask) {
      addComment({
        taskId: selectedTask.id,
        author: 'Current User', // In real app, this would come from auth
        content,
      });
    }
  };

  const getTasksByStatus = (status: ColumnType['id']) => {
    return tasks.filter(task => task.status === status);
  };

  const taskComments = selectedTask ? getCommentsByTaskId(selectedTask.id) : [];

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Tender Tasks</h1>
      
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex space-x-6 overflow-x-auto pb-6">
          {columns.map((column) => (
            <SortableContext
              key={column.id}
              items={getTasksByStatus(column.id).map(task => task.id)}
              strategy={verticalListSortingStrategy}
            >
              <Column
                column={column}
                tasks={getTasksByStatus(column.id)}
                onTaskClick={handleTaskClick}
              />
            </SortableContext>
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <TaskCard task={activeTask} isDragging />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Task Detail Modal */}
      <Modal
        isOpen={!!selectedTask}
        onClose={handleCloseDetail}
        title="Task Details"
        size="lg"
      >
        {selectedTask && (
          <TaskDetail
            task={selectedTask}
            comments={taskComments}
            onAddComment={handleAddComment}
            onClose={handleCloseDetail}
          />
        )}
      </Modal>
    </div>
  );
};