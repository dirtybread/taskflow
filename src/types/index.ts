// Task status and priority types
export type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'cancelled';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

// Category type
export interface Category {
  id: string;
  name: string;
  color: string;
}

// Task type
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

// Filter options
export interface TaskFilter {
  status?: TaskStatus;
  category?: string;
  priority?: TaskPriority;
}
