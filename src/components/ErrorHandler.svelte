<script lang="ts">
  import { writable } from 'svelte/store';

  interface Props {
    message?: string;
    onClose?: () => void;
  }

  let { message = 'An error occurred', onClose } = $props();

  const errorMessage = writable(message);

  function handleClose() {
    if (onClose) {
      onClose();
    }
  }
</script>

<div class="error-handler">
  <div class="error-content">
    <span class="error-icon">⚠️</span>
    <span class="error-message">{$errorMessage}</span>
    <button class="close-btn" onclick={handleClose}>×</button>
  </div>
</div>

<style>
  .error-handler {
    padding: 12px 16px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 6px;
    margin-bottom: 16px;
  }

  .error-content {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .error-icon {
    font-size: 16px;
  }

  .error-message {
    flex: 1;
    color: #991b1b;
    font-size: 14px;
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    padding: 0;
    color: #991b1b;
  }
</style>
