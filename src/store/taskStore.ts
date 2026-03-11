import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task, TaskStatus, TaskPriority } from '../types';

interface TaskStore {
  tasks: Task[];
  categories: Array<{ id: string; name: string; color: string }>;
  filter: { status?: TaskStatus; category?: string; priority?: TaskPriority };

  // Task actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;

  // Filter actions
  setFilter: (filter: TaskStore['filter']) => void;
  clearFilter: () => void;

  // Get filtered tasks
  getFilteredTasks: () => Task[];
}

const defaultCategories = [
  { id: 'work', name: '工作', color: '#3b82f6' },
  { id: 'personal', name: '个人', color: '#10b981' },
  { id: 'study', name: '学习', color: '#f59e0b' },
  { id: 'health', name: '健康', color: '#ef4444' },
];

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      categories: defaultCategories,
      filter: {},

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date().toISOString() }
              : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      toggleTaskStatus: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status:
                    task.status === 'completed' ? 'todo' : 'completed',
                  completedAt:
                    task.status === 'completed'
                      ? undefined
                      : new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                }
              : task
          ),
        }));
      },

      setFilter: (filter) => set({ filter }),

      clearFilter: () => set({ filter: {} }),

      getFilteredTasks: () => {
        const { tasks, filter } = get();
        return tasks.filter((task) => {
          if (filter.status && task.status !== filter.status) return false;
          if (filter.category && task.category !== filter.category) return false;
          if (filter.priority && task.priority !== filter.priority) return false;
          return true;
        });
      },
    }),
    {
      name: 'taskflow-storage',
    }
  )
);
