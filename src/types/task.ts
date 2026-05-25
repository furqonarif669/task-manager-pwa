export enum TaskColumn {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
  BLOCKED = 'blocked'
}

export enum Status {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
  BLOCKED = 'blocked'
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export interface Task {
  id: string
  title: string
  description?: string
  priority: Priority
  status: Status
  column: TaskColumn
  dueDate?: string
  createdAt: string
  completedAt?: string
  checklist?: ChecklistItem[]
  assignee?: string
  tags?: string[]
}

export interface ChecklistItem {
  id: string
  text: string
  completed: boolean
  order: number
}