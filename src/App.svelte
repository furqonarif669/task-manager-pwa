<script lang="ts">
  import KanbanColumn from '$components/KanbanColumn.svelte';
  import TaskCard from '$components/TaskCard.svelte';
  import TaskForm from '$components/TaskForm.svelte';
  import Settings from '$components/Settings.svelte';
  import { tasks, addTask } from '$stores/tasks';
  import { categories } from '$stores/categories';
  import { columns } from '$stores/columns';
  import { settings } from '$stores/settings';

  // UI state
  let showTaskForm = $state(false);
  let showSettings = $state(false);
  let selectedCategory = $state<any>(null);

  // Get tasks by column
  function getTasksByColumn(columnId: string) {
    return $tasks.filter(task => task.column === columnId);
  }

  function handleAddTask() {
    showTaskForm = true;
  }

  function handleCloseTaskForm() {
    showTaskForm = false;
  }

  function handleSelectCategory(category: any) {
    selectedCategory = category;
  }
</script>

<main>
  <header>
    <h1>Task Manager</h1>
    <p class="subtitle">Manage your tasks efficiently</p>
    <div class="header-actions">
      <button class="btn-header" onclick={handleAddTask}>+ New Task</button>
      <button class="btn-header" onclick={() => showSettings = !showSettings}>Settings</button>
    </div>
  </header>

  {#if showSettings}
    <div class="settings-container">
      <Settings {selectedCategory} onSelectCategory={handleSelectCategory} />
    </div>
  {/if}

  <div class="columns-container">
    {#each $columns as column}
      <KanbanColumn
        {column}
        tasks={getTasksByColumn(column.id)}
      />
    {/each}
  </div>

  {#if showTaskForm}
    <div class="task-form-container">
      <TaskForm onClose={handleCloseTaskForm} />
    </div>
  {/if}
</main>

<style>
  main {
    min-height: 100vh;
    background: #f5f7fa;
  }

  header {
    background: white;
    padding: 20px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;
  }

  header h1 {
    margin: 0;
    font-size: 24px;
    color: #1f2937;
  }

  .subtitle {
    margin: 4px 0 0 0;
    color: #6b7280;
    font-size: 14px;
  }

  .header-actions {
    display: flex;
    gap: 8px;
    margin-top: 12px;
  }

  .btn-header {
    padding: 8px 16px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    cursor: pointer;
  }

  .btn-header:hover {
    background: #2563eb;
  }

  .settings-container {
    max-width: 600px;
    margin: 0 auto 20px;
  }

  .columns-container {
    display: flex;
    gap: 16px;
    padding: 0 20px 20px;
    overflow-x: auto;
  }

  .task-form-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }
</style>
