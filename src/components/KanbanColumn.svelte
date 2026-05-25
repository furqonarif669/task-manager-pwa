<script lang="ts">
  import { writable, derived } from 'svelte/store';
  import type { Column, Task } from '$types';
  import { columnsStore, tasksStore } from '$stores';

  interface Props {
    column?: Column;
    tasks?: Task[];
    onDragStart?: () => void;
    onDragEnd?: () => void;
    onDragOver?: () => void;
    onDrop?: (taskId: string) => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onComplete?: () => void;
  }

  let { column, tasks, onDragStart, onDragEnd, onDragOver, onDrop, onEdit, onDelete, onComplete } = $props();

  // Column state
  const columnDragging = writable(false);
  const isDragging = false;

  // Derived store for tasks by column
  const tasksByColumn = derived($tasksStore, ($tasks) => {
    const columnTasks = $tasks.filter(t => t.column === column.id);
    return columnTasks.sort((a, b) => {
      const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.createdAt - a.createdAt;
    });
  });

  // Add task to column
  function handleAddTask() {
    window.dispatchEvent(new CustomEvent('add-task', {
      detail: { columnId: column.id }
    }));
  }

  // Delete column
  function handleDeleteColumn() {
    window.dispatchEvent(new CustomEvent('delete-column', {
      detail: { columnId: column.id }
    }));
  }
</script>

<div class="kanban-column" role="region" aria-label="{column.name}">
  <header class="column-header">
    <span class="column-title">{column.name}</span>
    <span class="column-count">({$tasksByColumn.length})</span>
    <button class="column-delete-btn" onclick={handleDeleteColumn}>×</button>
  </header>

  <div class="column-content">
    {#each $tasksByColumn as task}
      <div class="task-item" role="button" onclick={() => handleDragStart()}>
        <div class="task-title">{task.title}</div>
        <div class="task-actions">
          <button class="action-btn edit" onclick={() => handleEdit()}>Edit</button>
          <button class="action-btn complete" onclick={() => handleComplete()}>✓</button>
          <button class="action-btn delete" onclick={() => handleDelete()}>×</button>
        </div>
      </div>
    {/each}

    <button class="add-task-btn" onclick={handleAddTask}>+ Add Task</button>
  </div>
</div>

<style>
  .kanban-column {
    background: #f5f5f5;
    border-radius: 8px;
    padding: 12px;
    min-width: 280px;
    flex: 1;
  }

  .column-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  .column-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
    flex: 1;
  }

  .column-count {
    font-size: 12px;
    color: #6b7280;
    margin-right: 8px;
  }

  .column-delete-btn {
    background: none;
    border: none;
    font-size: 18px;
    color: #6b7280;
    cursor: pointer;
    padding: 0;
    line-height: 1;
  }

  .column-content {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 200px;
  }

  .task-item {
    background: white;
    border-radius: 4px;
    padding: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    cursor: grab;
  }

  .task-item:hover {
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  }

  .task-title {
    font-size: 14px;
    color: #1f2937;
    margin-bottom: 8px;
    line-height: 1.2;
  }

  .task-actions {
    display: flex;
    gap: 4px;
  }

  .action-btn {
    padding: 2px 6px;
    font-size: 10px;
    border: none;
    border-radius: 3px;
    cursor: pointer;
    background: #f3f4f6;
    color: #374151;
  }

  .action-btn:hover {
    background: #e5e7eb;
  }

  .action-btn.edit {
    background: #e0f2fe;
    color: #0284c7;
  }

  .action-btn.complete {
    background: #dcfce7;
    color: #16a32a;
  }

  .action-btn.delete {
    background: #fee2e2;
    color: #dc2626;
  }

  .add-task-btn {
    width: 100%;
    padding: 8px;
    font-size: 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    background: #f3f4f6;
    color: #374151;
    border: 1px dashed #d1d5db;
  }

  .add-task-btn:hover {
    background: #e5e7eb;
  }

  .kanban-column.dragging {
    opacity: 0.5;
  }
</style>