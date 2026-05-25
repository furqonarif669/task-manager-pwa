<script lang="ts">
  import type { Task, ChecklistItem } from '$types';
  import { tasksStore } from '$stores';

  interface Props {
    task?: Task;
    onClose: () => void;
  }

  let { task, onClose } = $props();

  // Form fields using $state
  let title = $state('');
  let description = $state('');
  let dueDate = $state('');
  let priority = $state<'Low' | 'Medium' | 'High'>('Medium');
  let assignee = $state('');

  // Form validation
  let titleError = $state('');

  function submitForm() {
    if (!title.trim()) {
      titleError = 'Title is required';
      return;
    }

    if (titleError) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      assignee,
      checklist: []
    };

    if (task) {
      tasksStore.updateTask(task.id, taskData);
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: taskData.title,
        description: taskData.description,
        dueDate: taskData.dueDate,
        priority: 'Medium',
        status: 'todo',
        column: 'todo',
        assignee: taskData.assignee,
        checklist: [],
        createdAt: Date.now().toString(),
        updatedAt: Date.now().toString()
      };
      tasksStore.add(newTask);
    }

    onClose();
  }

  function handleClose() {
    onClose();
  }
</script>

<div class="task-form">
  <div class="form-header">
    <h2>{task ? 'Edit Task' : 'New Task'}</h2>
    <button class="close-btn" onclick={handleClose}>×</button>
  </div>

  <form onsubmit={(e) => { e.preventDefault(); submitForm(); }}>
    <div class="form-group">
      <label for="title">Title</label>
      <input
        type="text"
        id="title"
        bind:value={title}
        placeholder="Task title"
      />
      {#if titleError}
        <span class="error">{titleError}</span>
      {/if}
    </div>

    <div class="form-group">
      <label for="description">Description</label>
      <textarea
        id="description"
        bind:value={description}
        placeholder="Task description"
        rows="3"
      ></textarea>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="priority">Priority</label>
        <select id="priority" bind:value={priority}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div class="form-group">
        <label for="dueDate">Due Date</label>
        <input type="date" id="dueDate" bind:value={dueDate} />
      </div>
    </div>

    <div class="form-group">
      <label for="assignee">Assignee</label>
      <input
        type="text"
        id="assignee"
        bind:value={assignee}
        placeholder="Assign to..."
      />
    </div>

    <div class="form-actions">
      <button type="button" class="btn-cancel" onclick={handleClose}>
        Cancel
      </button>
      <button type="submit" class="btn-submit">
        {task ? 'Update' : 'Create'} Task
      </button>
    </div>
  </form>
</div>

<style>
  .task-form {
    background: white;
    border-radius: 8px;
    padding: 20px;
    max-width: 500px;
    margin: 0 auto;
  }

  .form-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .form-header h2 {
    margin: 0;
    font-size: 18px;
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    padding: 0;
    line-height: 1;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-group label {
    display: block;
    margin-bottom: 4px;
    font-weight: 500;
    font-size: 14px;
  }

  .form-group input,
  .form-group textarea,
  .form-group select {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
    box-sizing: border-box;
  }

  .form-row {
    display: flex;
    gap: 16px;
  }

  .form-row .form-group {
    flex: 1;
  }

  .error {
    color: #f56565;
    font-size: 12px;
  }

  .form-actions {
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    margin-top: 20px;
  }

  .btn-cancel,
  .btn-submit {
    padding: 8px 16px;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
  }

  .btn-cancel {
    background: #e5e7eb;
    border: none;
  }

  .btn-submit {
    background: #3b82f6;
    color: white;
    border: none;
  }
</style>
