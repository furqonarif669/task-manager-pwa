import { writable, get } from 'svelte/store';

interface Column {
  id: string;
  name: string;
  order: number;
}

const STORAGE_KEY = 'task_manager_columns';

const initialColumns: Column[] = [
  { id: '1', name: 'To Do', order: 0 },
  { id: '2', name: 'In Progress', order: 1 },
  { id: '3', name: 'Done', order: 2 },
];

export const columns = writable<Column[]>(initialColumns);

export function addColumn(column: Omit<Column, 'id'>): void {
  const newColumn: Column = {
    ...column,
    id: crypto.randomUUID(),
  };
  const currentColumns = get(columns);
  const updatedColumns = [...currentColumns, newColumn].sort((a, b) => a.order - b.order);
  columns.set(updatedColumns);
  persistColumns();
}

export function removeColumn(id: string): void {
  const currentColumns = get(columns);
  const updatedColumns = currentColumns.filter((column) => column.id !== id);
  columns.set(updatedColumns);
  persistColumns();
}

export function reorderColumns(newOrder: Record<string, number>): void {
  const currentColumns = get(columns);
  const updated = currentColumns.map((column) => {
    return {
      ...column,
      order: newOrder[column.id] ?? column.order,
    };
  });
  columns.set(updated);
  persistColumns();
}

export function getColumns(): Column[] {
  return get(columns);
}

function persistColumns(): void {
  const currentColumns = get(columns);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentColumns));
}
