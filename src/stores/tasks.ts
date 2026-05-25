import { writable, get } from 'svelte/store';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
  createdAt: Date;
  updatedAt: Date;
}

const STORAGE_KEY = 'task_manager_tasks';

const initialTasks: Task[] = [];

export const tasks = writable<Task[]>(initialTasks);

export function loadFromDB(): void {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      tasks.set(parsed);
    } catch (e) {
      console.error('Failed to load tasks from DB', e);
    }
  }
}

export function addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): void {
  const newTask: Task = {
    id: crypto.randomUUID(),
    ...task,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const currentTasks = get(tasks);
  tasks.set([...currentTasks, newTask]);
  persistTasks();
}

export function updateTask(id: string, updates: Partial<Task>): void {
  const currentTasks = get(tasks);
  const updated = currentTasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        ...updates,
        updatedAt: new Date(),
      };
    }
    return task;
  });
  tasks.set(updated);
  persistTasks();
}

export function removeTask(id: string): void {
  const currentTasks = get(tasks);
  tasks.set(currentTasks.filter((task) => task.id !== id));
  persistTasks();
}

export function getTasks(): Task[] {
  return get(tasks);
}

function persistTasks(): void {
  const currentTasks = get(tasks);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentTasks));
}
