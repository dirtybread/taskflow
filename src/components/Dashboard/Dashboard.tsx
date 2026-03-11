import { useTaskStore } from '../../store/taskStore';
import type { TaskStatus } from '../../types';
import { TaskList } from '../TaskList';
import { AddTask } from '../AddTask';

export function Dashboard() {
  const { tasks, filter, setFilter, clearFilter } = useTaskStore();

  const todoTasks = tasks.filter((t) => t.status === 'todo' || t.status === 'in-progress');
  const completedTasks = tasks.filter((t) => t.status === 'completed');

  const todayTasks = todoTasks.filter((t) => {
    if (!t.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate.getTime() === today.getTime();
  });

  const overdueTasks = todoTasks.filter((t) => {
    if (!t.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">TaskFlow</h1>
          <p className="text-gray-600 mt-1">智能任务规划管理系统</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-blue-500">{todoTasks.length}</div>
            <div className="text-sm text-gray-500">待办任务</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-orange-500">{overdueTasks.length}</div>
            <div className="text-sm text-gray-500">已逾期</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-green-500">{todayTasks.length}</div>
            <div className="text-sm text-gray-500">今日任务</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-gray-500">{completedTasks.length}</div>
            <div className="text-sm text-gray-500">已完成</div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm font-medium text-gray-700">筛选:</span>
            <select
              value={filter.status || 'all'}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  status: e.target.value === 'all' ? undefined : (e.target.value as TaskStatus),
                })
              }
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">全部状态</option>
              <option value="todo">待办</option>
              <option value="in-progress">进行中</option>
              <option value="completed">已完成</option>
              <option value="cancelled">已取消</option>
            </select>

            <select
              value={filter.priority || 'all'}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  priority: e.target.value === 'all' ? undefined : (e.target.value as any),
                })
              }
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">全部优先级</option>
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
              <option value="urgent">紧急</option>
            </select>

            <button
              onClick={clearFilter}
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              清除筛选
            </button>
          </div>
        </div>

        {/* Add Task */}
        <div className="mb-6">
          <AddTask />
        </div>

        {/* Task Lists */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              {overdueTasks.length > 0 && (
                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse" />
              )}
              进行中的任务 ({todoTasks.length})
            </h2>
            <TaskList tasks={todoTasks} title="没有进行中的任务" />
          </div>

          {completedTasks.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                已完成任务 ({completedTasks.length})
              </h2>
              <TaskList tasks={completedTasks} title="没有已完成的任务" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
