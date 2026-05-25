<script lang="ts">
  import { writable, get } from 'svelte/store';
  import type { Category } from '$types';
  import { categories, addCategory, updateCategory, removeCategory } from '$stores';

  interface Props {
    selectedCategory?: Category | null;
    onSelectCategory?: (category: Category | null) => void;
  }

  let { selectedCategory = null, onSelectCategory } = $props();

  // UI state
  let showAddForm = $state(false);
  let editingCategory = $state<Category | null>(null);
  let showDeleteConfirm = $state(false);
  let deletingCategory = $state<Category | null>(null);

  let formName = $state('');
  let formColor = $state('#4299e1');

  // Category colors palette
  const colorPalette = [
    { name: 'Blue', value: '#4299e1' },
    { name: 'Red', value: '#f56565' },
    { name: 'Green', value: '#48bb78' },
    { name: 'Orange', value: '#ed8936' },
    { name: 'Purple', value: '#9f7aea' },
    { name: 'Pink', value: '#ed64a6' },
    { name: 'Teal', value: '#38b2ac' },
    { name: 'Gray', value: '#a0aec0' }
  ];

  // Category operations
  function handleAdd() {
    const name = formName.trim();
    if (!name) return;

    const category: Category = {
      id: Date.now().toString(),
      name,
      color: formColor
    };

    addCategory(category);
    formName = '';
    formColor = '#4299e1';
    showAddForm = false;
  }

  function handleEdit(category: Category) {
    editingCategory = category;
    formName = category.name;
    formColor = category.color || '#4299e1';
  }

  function handleUpdate() {
    const cat = editingCategory;
    if (!cat) return;

    const name = formName.trim();
    if (!name) return;

    updateCategory(cat.id, { name, color: formColor });
    editingCategory = null;
    formName = '';
    formColor = '#4299e1';
  }

  function handleDeleteRequest(category: Category) {
    deletingCategory = category;
    showDeleteConfirm = true;
  }

  function handleDeleteConfirm() {
    const cat = deletingCategory;
    if (!cat) return;

    removeCategory(cat.id);
    deletingCategory = null;
    showDeleteConfirm = false;

    if (selectedCategory?.id === cat.id) {
      selectedCategory = null;
      if (onSelectCategory) onSelectCategory(null);
    }
  }

  function handleCancelDelete() {
    deletingCategory = null;
    showDeleteConfirm = false;
  }

  function handleSelectCategory(category: Category) {
    selectedCategory = category;
    if (onSelectCategory) onSelectCategory(category);
  }

  function handleClearFilter() {
    selectedCategory = null;
    if (onSelectCategory) onSelectCategory(null);
  }

  function handleCancelEdit() {
    editingCategory = null;
    formName = '';
    formColor = '#4299e1';
  }
</script>

<div class="settings">
  <div class="settings-section">
    <div class="section-header">
      <h3>Categories</h3>
      <button class="btn-add" onclick={() => showAddForm = true}>+ Add</button>
    </div>

    {#if showAddForm}
      <div class="add-form">
        <input
          type="text"
          placeholder="Category name"
          bind:value={formName}
        />
        <div class="color-picker">
          {#each colorPalette as color}
            <button
              class="color-btn"
              class:selected={formColor === color.value}
              style="background: {color.value}"
              onclick={() => formColor = color.value}
            ></button>
          {/each}
        </div>
        <div class="form-actions">
          <button class="btn-cancel" onclick={() => showAddForm = false}>Cancel</button>
          <button class="btn-save" onclick={handleAdd}>Add</button>
        </div>
      </div>
    {/if}

    {#if editingCategory}
      <div class="edit-form">
        <input
          type="text"
          placeholder="Category name"
          bind:value={formName}
        />
        <div class="color-picker">
          {#each colorPalette as color}
            <button
              class="color-btn"
              class:selected={formColor === color.value}
              style="background: {color.value}"
              onclick={() => formColor = color.value}
            ></button>
          {/each}
        </div>
        <div class="form-actions">
          <button class="btn-cancel" onclick={handleCancelEdit}>Cancel</button>
          <button class="btn-save" onclick={handleUpdate}>Update</button>
        </div>
      </div>
    {/if}

    <div class="category-list">
      {#each get(categories) as category}
        <div
          class="category-item"
          class:selected={selectedCategory?.id === category.id}
          onclick={() => handleSelectCategory(category)}
          onkeydown={(e) => e.key === 'Enter' && handleSelectCategory(category)}
          role="button"
          tabindex="0"
        >
          <span class="category-color" style="background: {category.color}"></span>
          <span class="category-name">{category.name}</span>
          <div class="category-actions">
            <button
              class="action-btn edit"
              onclick={(e) => { e.stopPropagation(); handleEdit(category); }}
            >Edit</button>
            <button
              class="action-btn delete"
              onclick={(e) => { e.stopPropagation(); handleDeleteRequest(category); }}
            >Delete</button>
          </div>
        </div>
      {/each}
    </div>

    {#if selectedCategory}
      <button class="btn-clear" onclick={handleClearFilter}>Clear Filter</button>
    {/if}
  </div>

  {#if showDeleteConfirm && deletingCategory}
    <div class="modal-overlay">
      <div class="modal">
        <h4>Delete Category?</h4>
        <p>Are you sure you want to delete "{deletingCategory.name}"?</p>
        <div class="modal-actions">
          <button class="btn-cancel" onclick={handleCancelDelete}>Cancel</button>
          <button class="btn-delete" onclick={handleDeleteConfirm}>Delete</button>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .settings {
    padding: 16px;
  }

  .settings-section {
    background: white;
    border-radius: 8px;
    padding: 16px;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .section-header h3 {
    margin: 0;
    font-size: 16px;
  }

  .btn-add {
    background: #3b82f6;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
  }

  .add-form,
  .edit-form {
    background: #f9fafb;
    padding: 12px;
    border-radius: 6px;
    margin-bottom: 12px;
  }

  .add-form input,
  .edit-form input {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    margin-bottom: 8px;
    box-sizing: border-box;
  }

  .color-picker {
    display: flex;
    gap: 6px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  .color-btn {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid transparent;
    cursor: pointer;
  }

  .color-btn.selected {
    border-color: #1f2937;
  }

  .form-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  .btn-cancel,
  .btn-save,
  .btn-delete {
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
  }

  .btn-cancel {
    background: #e5e7eb;
    border: none;
  }

  .btn-save {
    background: #3b82f6;
    color: white;
    border: none;
  }

  .btn-delete {
    background: #ef4444;
    color: white;
    border: none;
  }

  .category-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .category-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: #f9fafb;
    border-radius: 6px;
    cursor: pointer;
  }

  .category-item:hover {
    background: #f3f4f6;
  }

  .category-item.selected {
    background: #e0e7ff;
  }

  .category-color {
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }

  .category-name {
    flex: 1;
    font-size: 14px;
  }

  .category-actions {
    display: flex;
    gap: 4px;
  }

  .action-btn {
    padding: 4px 8px;
    font-size: 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .action-btn.edit {
    background: #e5e7eb;
  }

  .action-btn.delete {
    background: #fee2e2;
    color: #dc2626;
  }

  .btn-clear {
    margin-top: 12px;
    width: 100%;
    padding: 8px;
    background: #f3f4f6;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
  }

  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .modal {
    background: white;
    padding: 20px;
    border-radius: 8px;
    max-width: 400px;
    width: 90%;
  }

  .modal h4 {
    margin: 0 0 8px 0;
  }

  .modal p {
    margin: 0 0 16px 0;
    color: #6b7280;
  }

  .modal-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
</style>
