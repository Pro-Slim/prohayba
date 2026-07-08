<script>
  import { prompts } from '../stores/promptStore.js'
  import { darkMode } from '../stores/darkModeStore.js'
  import PromptCard from './PromptCard.svelte'

  let searchQuery = ''

  $: filteredPrompts = $prompts.filter((prompt) => {
    const matchesSearch = prompt.content
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    return matchesSearch
  })
</script>

<div class="container" class:dark={$darkMode}>
  <div class="controls">
    <input
      type="text"
      placeholder="Search..."
      bind:value={searchQuery}
    />
  </div>

  <div class="prompts-list">
    {#if filteredPrompts.length === 0}
      <p class="empty">No prompts yet. Add one to get started!</p>
    {:else}
      {#each filteredPrompts as prompt (prompt.id)}
        <PromptCard {prompt} on:delete />
      {/each}
    {/if}
  </div>
</div>

<style>
  .container {
    width: 100%;
  }

  .controls {
    display: flex;
    gap: 12px;
    margin-bottom: 25px;
  }

  input,
  select {
    flex: 1;
    padding: 12px;
    border: 3px solid;
    font-size: 1rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: #FFFACD;
    font-family: 'Courier New', monospace;
  }

  input {
    border-color: #42A5F5;
    box-shadow: 6px 6px 0 rgba(66, 165, 245, 0.3);
  }

  select {
    border-color: #66BB6A;
    box-shadow: 6px 6px 0 rgba(102, 187, 106, 0.3);
  }

  input:focus,
  select:focus {
    outline: none;
    box-shadow: 8px 8px 0 rgba(102, 187, 106, 0.4),
                12px 12px 0 rgba(66, 165, 245, 0.3);
    transform: translate(-1px, -1px);
  }

  .container.dark input,
  .container.dark select {
    background: #1a2a4a;
    color: #00ffff;
  }

  .container.dark input {
    border-color: #00ffff;
    box-shadow: 6px 6px 0 rgba(0, 255, 255, 0.3);
  }

  .container.dark select {
    border-color: #00ff88;
    box-shadow: 6px 6px 0 rgba(0, 255, 136, 0.3);
  }

  .container.dark input:focus,
  .container.dark select:focus {
    box-shadow: 8px 8px 0 rgba(0, 255, 136, 0.4),
                12px 12px 0 rgba(0, 255, 255, 0.3);
  }

  .prompts-list {
    display: grid;
    gap: 18px;
  }

  .empty {
    text-align: center;
    color: #2d5016;
    padding: 60px 20px;
    background: #E0FFE0;
    border: 4px dashed #66BB6A;
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    box-shadow: 8px 8px 0 rgba(102, 187, 106, 0.3);
    font-family: 'Courier New', monospace;
  }

  .container.dark .empty {
    background: #1a2a4a;
    color: #00ff88;
    border-color: #00ff88;
    box-shadow: 8px 8px 0 rgba(0, 255, 136, 0.3);
  }
</style>
