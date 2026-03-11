import type { Task } from '../../types';
import { useTaskStore } from '../../store/taskStore';

interface TaskCardProps {
  task: Task;
}

const priorityColors = {
  low: 'bg-gray-100 text-gray-600',
  medium: 'bg-blue-100 text-blue-600',
  high: 'bg-orange-100 text-orange-600',
  urgent: 'bg-red-100 text-red-600',
};

const statusLabels = {
  todo: '待办',
  'in-progress': '进行中',
  completed: '已完成',
  cancelled: '已取消',
};

const categoryColors = {
  work: 'bg-blue-500',
  personal: 'bg-green-500',
  study: 'bg-yellow-500',
  health: 'bg-red-500',
};

export function TaskCard({ task }: TaskCardProps) {
  const { deleteTask, toggleTaskStatus, updateTask } = useTaskStore();

  const isCompleted = task.status === 'completed';

  const handleDelete = () => {
    if (confirm('确定要删除这个任务吗？')) {
      deleteTask(task.id);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      className={`p-4 rounded-lg border transition-all ${
        isCompleted
          ? 'bg-gray-50 border-gray-200 opacity-70'
          : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => toggleTaskStatus(task.id)}
          className={`mt-1 w-5 h-5 rounded border flex items-center justify-center ${
            isCompleted
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-400'
          }`}
        >
          {isCompleted && (
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={`font-medium ${isCompleted ? 'line-through text-gray-400' : 'text-gray-900'}`}
            >
              {task.title}
            </h3>
            <span className={`px-2 py-0.5 text-xs rounded-full ${priorityColors[task.priority]}`}>
              {task.priority === 'low' && '低'}
              {task.priority === 'medium' && '中'}
              {task.priority === 'high' && '高'}
              {task.priority === 'urgent' && '紧急'}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <span className={`w-2 h-2 rounded-full ${categoryColors[task.category as keyof typeof categoryColors] || 'bg-gray-400'}`} />
              {task.category}
            </span>
          </div>

          {task.description && (
            <p className={`mt-1 text-sm ${isCompleted ? 'text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}

          {task.dueDate && (
            <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              截止日期: {formatDate(task.dueDate)}
            </div>
          )}
        </div>

        <button
          onClick={handleDelete}
          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
