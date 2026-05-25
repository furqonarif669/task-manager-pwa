<script lang="ts">
  import { writable } from 'svelte/store';
  import type { Task } from '$types';
  import { settings } from '$stores/settings';

  interface Props {
    task: Task;
    columnId: string;
  }

  let { task, columnId } = $props();

  // Drag state
  const dragging = writable(false);
  const isDragging = false;

  // Drag handlers
  function handleDragStart() {
    dragging.update(() => true);

    // Emit drag event
    window.dispatchEvent(new CustomEvent('dragstart', {
      detail: { task, columnId }
    }));
  }

  function handleDragEnd() {
    dragging.update(() => false);
  }

  function handleDragOver() {
    // Handle drop target
    return false;
  }

  function handleDrop(taskId: string) {
    window.dispatchEvent(new CustomEvent('dragend', {
      detail: { taskId, columnId }
    }));
  }

  // Priority badge colors
  const priorityColors: Record<string, string> = {
    Low: '#48bb78',
    Medium: '#ed8936',
    High: '#f56565'
  };

  // Task actions
  function handleEdit() {
    // Open edit modal
    window.dispatchEvent(new CustomEvent('edit', {
      detail: { task }
    }));
  }

  function handleDelete() {
    // Confirm and delete task
    window.dispatchEvent(new CustomEvent('delete', {
      detail: { task }
    }));
  }

  function handleComplete() {
    // Mark task as completed
    window.dispatchEvent(new CustomEvent('complete', {
      detail: { task }
    }));
  }

  // Checklist items
  const checklistItems = writable(task.checklist || []);

  const checklist = $derived($checklistItems);

  function toggleChecklistItem(itemId: string) {
    const updated = checklist.map(item => 
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    checklistItems.update(() => updated);
  }

  function addChecklistItem() {
    const newId = Date.now().toString();
    checklistItems.update(items => [...items, { id: newId, text: '', completed: false }]);
  }
</script>

<div class="task-card" on:dragstart={handleDragStart} on:dragend={handleDragEnd}>
  <div class="task-header">
    <span class="task-title">{task.title}</span>
    <div class="task-priority">
      <span class="priority-badge" style="background: {priorityColors[task.priority] || '#ed8936'}">
        {task.priority}
      </span>
    </div>
  </div>

  {#if $settings.showDescriptions && task.description}
    <div class="task-description">{task.description}</div>
  {/if}

  {#if $settings.showAssignees && task.assignee}
    <div class="task-assignee">
      <span class="assignee-icon">👤</span>
      {task.assignee}
    </div>
  {/if}

  {#if task.dueDate}
    <div class="task-due-date">
      <span class="due-date-icon">📅</span>
      {$settings.dateFormat
        ? new Date(task.dueDate).toLocaleDateString($settings.dateFormat)
        : new Date(task.dueDate).toLocaleDateString()}
    </div>
  {/if}

  {#if task.checklist && task.checklist.length > 0}
    <div class="task-checklist">
      {#each task.checklist as item}
        <label class="checklist-item">
          <input 
            type="checkbox" 
            checked={item.completed} 
            on:change={() => toggleChecklistItem(item.id)}
          />
          <span class="checklist-text">{item.text}</span>
        </label>
      {/each}
      <button class="add-checklist" on:click={addChecklistItem}>+</button>
    </div>
  {/if}

  <div class="task-actions">
    <button class="action-btn" on:click={handleEdit}>Edit</button>
    <button class="action-btn" on:click={handleDelete}>Delete</button>
    {#if task.status !== 'done'}
      <button class="action-btn" on:click={handleComplete}>Complete</button>
    {/if}
  </div>
</div>

<style>
  .task-card {
    background: white;
    border-radius: 8px;
    padding: 12px;
    margin: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    cursor: grab;
    transition: all 0.2s;
  }

  .task-card.dragging {
    opacity: 0.5;
    cursor: grabbing;
  }

  .task-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .task-title {
    font-weight: 600;
    font-size: 14px;
    flex: 1;
  }

  .task-priority {
    display: flex;
    align-items: center;
  }

  .priority-badge {
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 11px;
    color: white;
    text-transform: capitalize;
  }

  .task-description {
    font-size: 13px;
    color: #6b7280;
    margin-bottom: 8px;
    line-height: 1.5;
  }

  .task-assignee {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 8px;
  }

  .task-due-date {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 8px;
  }

  .task-checklist {
    margin-bottom: 12px;
  }

  .checklist-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    margin-bottom: 4px;
  }

  .checklist-item input {
    width: 16px;
    height: 16px;
    cursor: pointer;
  }

  .checklist-text {
    flex: 1;
    cursor: pointer;
  }

  .add-checklist {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 18px;
    color: #6b7280;
    padding: 2px;
    margin-left: -4px;
  }

  .task-actions {
    display: flex;
    gap: 4px;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid #e5e7eb;
  }

  .action-btn {
    flex: 1;
    padding: 4px 8px;
    font-size: 11px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    background: #f3f4f6;
    color: #374151;
  }

  .action-btn:hover {
    background: #e5e7eb;
  }
</style>