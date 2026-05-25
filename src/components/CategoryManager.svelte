<script lang="ts">
  import { writable } from 'svelte/store';
  import type { Category } from '$types';
  import { categoriesStore } from '$stores';

  interface Props {
    categories?: Category[];
  }

  let { categories } = $props();

  // Categories management
  const categoryStore = writable<Category[]>([]);

  // Drag handlers for category reordering
  function handleDragStart(categoryId: string) {
    window.dispatchEvent(new CustomEvent('dragstart', {
      detail: { categoryId, type: 'category' }
    }));
  }

  function handleDragEnd(categoryId: string) {
    window.dispatchEvent(new CustomEvent('dragend', {
      detail: { categoryId, type: 'category' }
    }));
  }

  function handleDragOver(categoryId: string) {
    return true;
  }

  // Add new category
  function handleAddCategory() {
    const newCategory: Category = {
      id: crypto.randomUUID(),
      name: 'New Category',
      color: '#6b7280',
      icon: '📌'
    };
    categoriesStore.addCategory(newCategory);
    categoriesStore.update(prev => [...prev, newCategory]);
  }

  // Edit category
  function handleEditCategory(category: Category) {
    window.dispatchEvent(new CustomEvent('edit', {
      detail: { type: 'category', category }
    }));
  }

  // Delete category
  function handleDeleteCategory(categoryId: string) {
    categoriesStore.deleteCategory(categoryId);
    categoriesStore.update(prev => prev.filter(c => c.id !== categoryId));
  }

  // Move category
  function handleMoveCategory(categoryId: string, newOrder: number) {
    categoriesStore.updateCategory(categoryId, { order: newOrder });
  }
</script>

<div class="category-manager">
  <div class="category-list">
    {#each $categoryStore as category}
      <div 
        class="category-item"
        onclick={() => handleDragStart(category.id)}
      >
        <span class="category-icon">{category.icon}</span>
        <span class="category-name">{category.name}</span>
        <span class="category-color" style="background: {category.color}"></span>
        
        <div class="category-actions">
          <button 
            class="action-btn edit" 
            onclick={() => handleEditCategory(category)}
          >Edit</button>
          <button 
            class="action-btn delete" 
            onclick={() => handleDeleteCategory(category.id)}
          >Delete</button>
        </div>
      </div>
    {/each}

    <button class="add-category-btn" onclick={handleAddCategory}>
      + Add Category
    </button>
  </div>
</div>

<style>
  .category-manager {
    padding: 16px;
  }

  .category-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
  }

  .category-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px;
    background: white;
    border-radius: 4px;
    border: 1px solid #e5e7eb;
    cursor: grab;
  }

  .category-icon {
    font-size: 18px;
    min-width: 24px;
  }

  .category-name {
    flex: 1;
    font-size: 14px;
    color: #1f2937;
  }

  .category-color {
    width: 12px;
    height: 12px;
    border-radius: 2px;
    flex-shrink: 0;
  }

  .category-actions {
    display: flex;
    gap: 4px;
    margin-left: auto;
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

  .action-btn.delete {
    color: #dc2626;
  }

  .add-category-btn {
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

  .add-category-btn:hover {
    background: #e5e7eb;
  }

  :global {
    .category-manager.drag-over {
      background: #f9fafb;
    }
  }
</style>