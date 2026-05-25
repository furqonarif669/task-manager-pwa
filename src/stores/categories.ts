import { writable, get } from 'svelte/store';

interface Category {
  id: string;
  name: string;
  color?: string;
}

const STORAGE_KEY = 'task_manager_categories';

const initialCategories: Category[] = [
  { id: '1', name: 'Personal', color: '#3498db' },
  { id: '2', name: 'Work', color: '#2ecc71' },
  { id: '3', name: 'Shopping', color: '#e74c3c' },
];

export const categories = writable<Category[]>(initialCategories);

export function addCategory(category: Omit<Category, 'id'>): void {
  const newCategory: Category = {
    ...category,
    id: crypto.randomUUID(),
  };
  const currentCategories = get(categories);
  categories.set([...currentCategories, newCategory]);
  persistCategories();
}

export function updateCategory(id: string, updates: Partial<Category>): void {
  const currentCategories = get(categories);
  const updated = currentCategories.map((category) => {
    if (category.id === id) {
      return {
        ...category,
        ...updates,
      };
    }
    return category;
  });
  categories.set(updated);
  persistCategories();
}

export function removeCategory(id: string): void {
  const currentCategories = get(categories);
  categories.set(currentCategories.filter((category) => category.id !== id));
  persistCategories();
}

export function getCategories(): Category[] {
  return get(categories);
}

function persistCategories(): void {
  const currentCategories = get(categories);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentCategories));
}
