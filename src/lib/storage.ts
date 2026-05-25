/**
 * Storage abstraction layer with IndexedDB adapter
 * Provides high-level storage methods for Task Manager PWA
 */

import {
  initIndexedDB,
  getStore,
  putStore,
  getStoreItem,
  deleteStoreItem,
  getAllFromStore,
  saveToStore,
  clearStore
} from './indexeddb';

export interface IndexedDBStorage {
  getAllTasks: () => Promise<any[]>;
  saveTasks: (items: any[]) => Promise<void>;
  getAllCategories: () => Promise<any[]>;
  saveCategories: (items: any[]) => Promise<void>;
  getAllColumns: () => Promise<any[]>;
  saveColumns: (items: any[]) => Promise<void>;
  getSettings: () => Promise<any>;
  saveSettings: (item: any) => Promise<void>;
}

export const indexeddbStorage: IndexedDBStorage = {
  getAllTasks: async () => {
    return getAllFromStore('tasks');
  },
  
  saveTasks: async (items: any[]) => {
    return saveToStore('tasks', items);
  },
  
  getAllCategories: async () => {
    return getAllFromStore('categories');
  },
  
  saveCategories: async (items: any[]) => {
    return saveToStore('categories', items);
  },
  
  getAllColumns: async () => {
    return getAllFromStore('columns');
  },
  
  saveColumns: async (items: any[]) => {
    return saveToStore('columns', items);
  },
  
  getSettings: async () => {
    return getStoreItem('settings', 'settings');
  },
  
  saveSettings: async (item: any) => {
    return putStore('settings', item);
  }
};
