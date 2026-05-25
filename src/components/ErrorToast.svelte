<script lang="ts">
  import { writable } from 'svelte/store';
  import type { Category } from '$types';
  import { categoriesStore, tasksStore } from '$stores';

  interface Props {
    categories: Category[];
    selectedCategory: Category | null;
  }

  let { categories, selectedCategory } = $props();

  // UI state
  const showAddForm = writable(false);
  const editingCategory = writable<Category | null>(null);
  const showDeleteConfirm = writable(false);
  const deletingCategory = writable<Category | null>(null);

  const formName = writable('');
  const formColor = writable('#4299e1');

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
    const name = formName.value.trim();
    if (!name) return;

    const category: Category = {
      id: Date.now().toString(),
      name,
      color: formColor.value
    };

    categoriesStore.add(category);
    formName.set('');
    formColor.set('#4299e1');
    showAddForm.set(false);
  }

  function handleEdit(category: Category) {
    editingCategory.set(category);
    formName.set(category.name);
    formColor.set(category.color);
  }

  function handleUpdate() {
    const cat = editingCategory.value;
    if (!cat) return;

    const name = formName.value.trim();
    if (!name) return;

    categoriesStore.update(cat.id, { name, color: formColor.value });
    editingCategory.set(null);
    formName.set('');
    formColor.set('#4299e1');
  }

  function handleDeleteRequest(category: Category) {
    deletingCategory.set(category);
    showDeleteConfirm.set(true);
  }

  function handleDeleteConfirm() {
    const cat = deletingCategory.value;
    if (!cat) return;
    categoriesStore.remove(cat.id);
    deletingCategory.set(null);
    showDeleteConfirm.set(false);

    if (selectedCategory?.id === cat.id) {
      selectedCategory = null;
      categoriesStore.setCategory(null);
    }
  }

  function handleCancelDelete() {
    deletingCategory.set(null);
    showDeleteConfirm.set(false);
  }

  function handleSelectCategory(category: Category) {
    selectedCategory = category;
    categoriesStore.setCategory(category.id);
  }

  function handleClearFilter() {
    selectedCategory = null;
    categoriesStore.setCategory(null);
  }