<script>
  import { prompts } from './stores/promptStore.js'
  import { darkMode } from './stores/darkModeStore.js'
  import PromptList from './components/PromptList.svelte'
  import PromptForm from './components/PromptForm.svelte'
  import { onMount } from 'svelte'

  let showForm = false
  let showMdForm = false
  let showInfo = false

  function addPrompt(event) {
    const prompt = event.detail
    prompts.add(prompt)
    showForm = false
  }

  function deletePrompt(event) {
    const id = event.detail
    prompts.remove(id)
  }

  function toggleInfo() {
    showInfo = !showInfo
  }

  function addMd(event) {
    const md = event.detail
    prompts.add(md)
    showMdForm = false
  }

  onMount(() => {
    const updateTheme = () => {
      document.documentElement.setAttribute('data-theme', $darkMode ? 'dark' : 'light')
      document.body.setAttribute('data-theme', $darkMode ? 'dark' : 'light')
    }
    updateTheme()
  })

  $: {
    if (typeof window !== 'undefined') {
      document.documentElement.setAttribute('data-theme', $darkMode ? 'dark' : 'light')
      document.body.setAttribute('data-theme', $darkMode ? 'dark' : 'light')
    }
  }
</script>


<main data-theme={$darkMode ? 'dark' : 'light'}>
  <header>
    <h1>🎨 Prompt Storage</h1>
    <div class="header-buttons">
      <button class="dark-mode-btn" on:click={() => darkMode.toggle()} title="Toggle dark mode">
        {$darkMode ? '☀️' : '🌙'}
      </button>
      <button class="info-btn" on:click={toggleInfo} title="View project info">
        ℹ️
      </button>
      <div class="prompt-button-group">
        <button on:click={() => (showForm = !showForm)}>
          {showForm ? 'Cancel' : '+ New Prompt'}
        </button>
        <button class="docs-btn" on:click={() => (showMdForm = !showMdForm)} title="Add MD structure">
          + MD
        </button>
      </div>
    </div>
  </header>

  {#if showInfo}
    <div class="info-panel" data-theme={$darkMode ? 'dark' : 'light'}>
      <div class="info-content">
        <h2>📋 Project Info</h2>
        <p><strong>Prompt Storage</strong> — A simple, offline-first browser application for storing, organizing, and copying prompts you use with Claude and other LLMs.</p>

        <h3>✨ Features</h3>
        <ul>
          <li>Quick capture with labels and tags</li>
          <li>Copy to clipboard with one click</li>
          <li>Label & organize prompts</li>
          <li>Search & filter functionality</li>
          <li>Mark favorites with ⭐</li>
          <li>All data stored locally (offline-first)</li>
          <li>🌙 Dark mode support with pixel art</li>
        </ul>

        <h3>🎨 Design</h3>
        <p>Pastel colors (yellow, green, blue) with edgy shapes and prominent shadows for a bold, retro aesthetic.</p>

        <h3>💾 Storage</h3>
        <p>All prompts are stored in your browser's localStorage. Your data is always local and private.</p>

        <button on:click={() => (showInfo = false)} class="close-btn">Close</button>
      </div>
    </div>
  {/if}

  {#if showMdForm}
    <PromptForm on:submit={addMd} />
  {/if}

  {#if showForm}
    <PromptForm on:submit={addPrompt} />
  {/if}

  <PromptList on:delete={deletePrompt} />
</main>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    font-family: 'Courier New', monospace;
    background: linear-gradient(135deg, #FFFACD 0%, #E0FFE0 50%, #E0F7FF 100%);
    color: #2c3e50;
    min-height: 100vh;
    transition: background 0.3s;
  }

  :global(body[data-theme='dark']) {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    color: #e0e0e0;
  }

  :global(* ) {
    box-sizing: border-box;
  }

  main {
    max-width: 900px;
    margin: 0 auto;
    padding: 20px;
    position: relative;
  }

  main[data-theme='dark']::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
      repeating-linear-gradient(
        0deg,
        rgba(255, 255, 255, 0.02),
        rgba(255, 255, 255, 0.02) 1px,
        transparent 1px,
        transparent 2px
      );
    pointer-events: none;
    z-index: -1;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    background: #FFF9C4;
    padding: 20px;
    border: 3px solid #66BB6A;
    box-shadow: 8px 8px 0 rgba(102, 187, 106, 0.3),
                16px 16px 0 rgba(66, 165, 245, 0.2);
    position: relative;
    overflow: hidden;
  }

  header[data-theme='dark'] {
    background: #1a1a2e;
    border-color: #00d4ff;
    box-shadow: 8px 8px 0 rgba(0, 212, 255, 0.3),
                16px 16px 0 rgba(255, 0, 127, 0.2);
  }

  header::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 100px;
    height: 100px;
    background:
      linear-gradient(45deg, transparent 48%, currentColor 48%, currentColor 52%, transparent 52%),
      linear-gradient(-45deg, transparent 48%, currentColor 48%, currentColor 52%, transparent 52%);
    background-size: 12px 12px;
    opacity: 0.1;
    pointer-events: none;
  }

  h1 {
    margin: 0;
    font-size: 2rem;
    color: #2d5016;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  header[data-theme='dark'] h1 {
    color: #00ff88;
    text-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
  }

  .header-buttons {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .prompt-button-group {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .docs-btn {
    padding: 12px 16px;
    background: #FFE082;
    color: #F9A825;
    border: 3px solid #F9A825;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-size: 0.9rem;
    box-shadow: 5px 5px 0 rgba(249, 168, 37, 0.3);
  }

  .docs-btn:hover {
    background: #FFD54F;
    box-shadow: 6px 6px 0 rgba(249, 168, 37, 0.5);
    transform: translate(-1px, -1px);
  }

  header[data-theme='dark'] .docs-btn {
    background: #1a3a2a;
    color: #00ffaa;
    border-color: #00ffaa;
    box-shadow: 5px 5px 0 rgba(0, 255, 170, 0.3);
  }

  header[data-theme='dark'] .docs-btn:hover {
    background: #1a4a3a;
    box-shadow: 6px 6px 0 rgba(0, 255, 170, 0.5);
  }

  button {
    padding: 12px 24px;
    background: #90CAF9;
    color: #003d82;
    border: 3px solid #1976D2;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    box-shadow: 6px 6px 0 rgba(25, 118, 210, 0.4),
                12px 12px 0 rgba(102, 187, 106, 0.2);
    transition: all 0.1s;
    font-family: 'Courier New', monospace;
  }

  button:hover {
    background: #64B5F6;
    box-shadow: 8px 8px 0 rgba(25, 118, 210, 0.5),
                14px 14px 0 rgba(102, 187, 106, 0.3);
    transform: translate(-1px, -1px);
  }

  button:active {
    transform: translate(2px, 2px);
    box-shadow: 2px 2px 0 rgba(25, 118, 210, 0.4);
  }

  .dark-mode-btn,
  .info-btn {
    padding: 10px 15px;
    background: transparent;
    color: inherit;
    border: 3px solid;
    font-size: 1.2rem;
    border-color: #F9A825;
  }

  header[data-theme='dark'] .dark-mode-btn,
  header[data-theme='dark'] .info-btn {
    border-color: #FFD700;
  }

  .dark-mode-btn:hover,
  .info-btn:hover {
    background: rgba(249, 168, 37, 0.2);
  }

  header[data-theme='dark'] .dark-mode-btn:hover,
  header[data-theme='dark'] .info-btn:hover {
    background: rgba(255, 215, 0, 0.2);
  }

  .info-panel {
    background: #E0FFE0;
    border: 4px solid #66BB6A;
    padding: 24px;
    margin-bottom: 25px;
    box-shadow: 8px 8px 0 rgba(102, 187, 106, 0.4),
                16px 16px 0 rgba(66, 165, 245, 0.2);
    animation: slideDown 0.2s ease-out;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .info-panel[data-theme='dark'] {
    background: #1a2a4a;
    border-color: #00ff88;
    box-shadow: 8px 8px 0 rgba(0, 255, 136, 0.3),
                16px 16px 0 rgba(0, 255, 255, 0.2);
  }

  .info-content {
    color: #2d5016;
  }

  .info-panel[data-theme='dark'] .info-content {
    color: #00ff88;
  }

  .info-content h2 {
    margin: 0 0 15px 0;
    font-size: 1.5rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: 'Courier New', monospace;
  }

  .info-content h3 {
    margin: 20px 0 10px 0;
    font-size: 1.1rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-family: 'Courier New', monospace;
    border-bottom: 2px solid #66BB6A;
    padding-bottom: 5px;
  }

  .info-panel[data-theme='dark'] .info-content h3 {
    border-bottom-color: #00ff88;
  }

  .info-content p {
    margin: 0 0 15px 0;
    line-height: 1.6;
    font-family: 'Courier New', monospace;
  }

  .info-content ul {
    margin: 0 0 15px 0;
    padding-left: 25px;
    font-family: 'Courier New', monospace;
  }

  .info-content li {
    margin-bottom: 8px;
  }

  .close-btn {
    background: #A5D6A7;
    color: #1B5E20;
    border-color: #2E7D32;
    margin-top: 20px;
  }

  .info-panel[data-theme='dark'] .close-btn {
    background: #00aa44;
    color: #000;
    border-color: #00ff88;
  }

  .docs-panel {
    background: #E0FFE0;
    border: 4px solid #66BB6A;
    margin-bottom: 25px;
    box-shadow: 8px 8px 0 rgba(102, 187, 106, 0.4),
                16px 16px 0 rgba(66, 165, 245, 0.2);
    animation: slideDown 0.2s ease-out;
    max-height: 500px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .docs-panel[data-theme='dark'] {
    background: #1a2a4a;
    border-color: #00ffff;
    box-shadow: 8px 8px 0 rgba(0, 255, 255, 0.3),
                16px 16px 0 rgba(0, 255, 136, 0.2);
  }

  .docs-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    border-bottom: 3px solid #66BB6A;
    background: #FFF9C4;
  }

  .docs-panel[data-theme='dark'] .docs-header {
    background: #0f1e3a;
    border-bottom-color: #00ffff;
  }

  .docs-header h2 {
    margin: 0;
    font-size: 1.3rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: 'Courier New', monospace;
    color: #2d5016;
  }

  .docs-panel[data-theme='dark'] .docs-header h2 {
    color: #00ffff;
  }

  .close-btn-small {
    background: none;
    border: 2px solid #66BB6A;
    color: #66BB6A;
    padding: 4px 10px;
    font-size: 1.5rem;
    cursor: pointer;
    font-weight: bold;
    box-shadow: 2px 2px 0 rgba(102, 187, 106, 0.3);
    transition: all 0.1s;
  }

  .close-btn-small:hover {
    box-shadow: 3px 3px 0 rgba(102, 187, 106, 0.5);
    transform: translate(-1px, -1px);
  }

  .docs-panel[data-theme='dark'] .close-btn-small {
    border-color: #00ffff;
    color: #00ffff;
    box-shadow: 2px 2px 0 rgba(0, 255, 255, 0.3);
  }

  .docs-panel[data-theme='dark'] .close-btn-small:hover {
    box-shadow: 3px 3px 0 rgba(0, 255, 255, 0.5);
  }

  .docs-content {
    padding: 16px 24px;
    overflow-y: auto;
    color: #2d5016;
    font-family: 'Courier New', monospace;
    font-size: 0.85rem;
    line-height: 1.5;
  }

  .docs-panel[data-theme='dark'] .docs-content {
    color: #00ff88;
    background: #0f1e3a;
  }

  .docs-content pre {
    margin: 0;
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: 'Courier New', monospace;
  }
</style>
