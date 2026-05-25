export { tasks, addTask, updateTask, removeTask, getTasks } from './tasks';
export { settings, updateSetting, updateSettings, getSettings } from './settings';
export { categories, addCategory, updateCategory, removeCategory, getCategories } from './categories';
export { columns, addColumn, removeColumn, reorderColumns, getColumns } from './columns';

import { tasks } from './tasks';
import { settings } from './settings';
import { categories } from './categories';
import { columns } from './columns';

export const tasksStore = tasks;
export const settingsStore = settings;
export const categoriesStore = categories;
export const columnsStore = columns;
