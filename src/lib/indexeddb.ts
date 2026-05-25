/**
 * IndexedDB wrapper for Task Manager PWA
 * Provides low-level IndexedDB operations
 */

const DB_NAME = 'taskmanager';
const DB_VERSION = 1;
const DB_STORES = {
  tasks: 'tasks',
  categories: 'categories',
  columns: 'columns',
  settings: 'settings'
};

/**
 * Initialize the database and create indexes
 */
export async function initIndexedDB() {
  const db = await openDB(DB_NAME, DB_VERSION);
  
  // Create indexes if they don't exist
  if (!db.indexNames.includes('tasks_by_id')) {
    await db.createIndex('tasks', 'id', { unique: true });
  }
  if (!db.indexNames.includes('categories_by_id')) {
    await db.createIndex('categories', 'id', { unique: true });
  }
  if (!db.indexNames.includes('columns_by_id')) {
    await db.createIndex('columns', 'id', { unique: true });
  }
  
  return db;
}

/**
 * Get a specific store transaction
 */
export async function getStore(storeName: string) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readonly');
}

/**
 * Write to a specific store
 */
export async function putStore(storeName: string, value: any) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readwrite').put(value);
}

/**
 * Read from a specific store by key
 */
export async function getStoreItem(storeName: string, key: string) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readonly').get(key);
}

/**
 * Delete from a specific store by key
 */
export async function deleteStoreItem(storeName: string, key: string) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readwrite').delete(key);
}

/**
 * Get all items from a store
 */
export async function getAllFromStore(storeName: string) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readonly').getAll();
}

/**
 * Save all items to a store
 */
export async function saveToStore(storeName: string, items: any[]) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readwrite').putAll(items);
}

/**
 * Clear all items from a store
 */
export async function clearStore(storeName: string) {
  const db = await initIndexedDB();
  return db.transaction(storeName, 'readwrite').clear();
}
