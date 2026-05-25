import { writable, get } from 'svelte/store';

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  notifications: boolean;
  categoryId: string | null;
  showDescriptions: boolean;
  showAssignees: boolean;
  dateFormat: string;
}

const STORAGE_KEY = 'task_manager_settings';

const defaultSettings: Settings = {
  theme: 'system',
  language: 'en',
  notifications: true,
  categoryId: null,
  showDescriptions: true,
  showAssignees: true,
  dateFormat: '',
};

export const settings = writable<Settings>(defaultSettings);

export function updateSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
  const currentSettings = get(settings);
  settings.set({
    ...currentSettings,
    [key]: value,
  });
  persistSettings();
}

export function updateSettings(updates: Partial<Settings>): void {
  const currentSettings = get(settings);
  settings.set({
    ...currentSettings,
    ...updates,
  });
  persistSettings();
}

export function getSettings(): Settings {
  return get(settings);
}

function persistSettings(): void {
  const currentSettings = get(settings);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSettings));
}
