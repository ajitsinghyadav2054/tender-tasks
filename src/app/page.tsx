import { DragDropBoard } from '@/components/board/DragDropBoard';
import { initialTasks } from '@/data/mockData';

export default function Home() {
  return <DragDropBoard initialTasks={initialTasks} />;
}