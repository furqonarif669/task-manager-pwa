export type CategoryFormData = {
  name: string
  description?: string
  color?: string
  icon?: string
}

export interface Category {
  id: string
  name: string
  description: string
  color: string
  icon: string
}

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'work',
    name: 'Work',
    description: 'Work-related tasks',
    color: '#3B82F6',
    icon: 'briefcase'
  },
  {
    id: 'personal',
    name: 'Personal',
    description: 'Personal tasks',
    color: '#10B981',
    icon: 'user'
  },
  {
    id: 'shopping',
    name: 'Shopping',
    description: 'Shopping list items',
    color: '#F59E0B',
    icon: 'shopping-cart'
  },
  {
    id: 'health',
    name: 'Health',
    description: 'Health and wellness',
    color: '#EF4444',
    icon: 'heart'
  },
  {
    id: 'learning',
    name: 'Learning',
    description: 'Learning and education',
    color: '#8B5CF6',
    icon: 'graduation-cap'
  }
]