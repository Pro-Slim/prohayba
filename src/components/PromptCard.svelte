<script>
  import { prompts } from '../stores/promptStore.js'
  import { darkMode } from '../stores/darkModeStore.js'
  import { createEventDispatcher } from 'svelte'

  export let prompt

  const dispatch = createEventDispatcher()

  let copyFeedback = false
  let showFull = false
  let isEditing = false
  let editContent = prompt.content
  let editTags = [...prompt.tags]
  let editTagInput = ''

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(prompt.content)
      copyFeedback = true
      setTimeout(() => (copyFeedback = false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  function handleDelete() {
    if (confirm('Delete this prompt?')) {
      prompts.remove(prompt.id)
      dispatch('delete', prompt.id)
    }
  }

  function toggleFavorite() {
    prompts.toggleFavorite(prompt.id)
  }

  function startEdit() {
    isEditing = true
    editContent = prompt.content
    editTags = [...prompt.tags]
  }

  function cancelEdit() {
    isEditing = false
  }

  function saveEdit() {
    if (!editContent.trim()) {
      alert('Content cannot be empty')
      return
    }
    prompts.update(prompt.id, {
      content: editContent.trim(),
      tags: editTags,
    })
    isEditing = false
  }

  function addEditTag() {
    if (editTagInput.trim() && !editTags.includes(editTagInput.trim())) {
      editTags = [...editTags, editTagInput.trim()]
      editTagInput = ''
    }
  }

  function removeEditTag(index) {
    editTags = editTags.filter((_, i) => i !== index)
  }
</script>

{#if isEditing}
  <div class="card edit-mode" class:dark={$darkMode}>
    <div class="edit-header">
      <h3>Edit Content</h3>
      <button class="close-edit" on:click={cancelEdit}>×</button>
    </div>

    <div class="form-group">
      <label>Prompt</label>
      <textarea bind:value={editContent} rows="6" />
    </div>

    <div class="form-group">
      <label>Tags</label>
      <div class="tag-input-group">
        <input
          type="text"
          bind:value={editTagInput}
          placeholder="Add tags"
          on:keydown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addEditTag()
            }
          }}
        />
        <button on:click={addEditTag}>Add</button>
      </div>

      {#if editTags.length > 0}
        <div class="edit-tags">
          {#each editTags as tag, index}
            <span class="tag-item">
              {tag}
              <button on:click={() => removeEditTag(index)}>×</button>
            </span>
          {/each}
        </div>
      {/if}
    </div>

    <div class="edit-actions">
      <button class="save-btn" on:click={saveEdit}>Save Changes</button>
      <button class="cancel-btn" on:click={cancelEdit}>Cancel</button>
    </div>
  </div>
{:else}
  <div class="card" class:dark={$darkMode}>
    <div class="header">
      <div>
        <span class="date">{new Date(prompt.createdAt).toLocaleDateString()}</span>
      </div>
      <button
        class="favorite"
        on:click={toggleFavorite}
        title={prompt.isFavorite ? 'Remove favorite' : 'Add favorite'}
      >
        {prompt.isFavorite ? '★' : '☆'}
      </button>
    </div>

    <div class="content">
      <p class:truncated={!showFull}>
        {#if showFull || prompt.content.length < 150}
          {prompt.content}
        {:else}
          {prompt.content.substring(0, 150)}...
        {/if}
      </p>
      {#if prompt.content.length > 150}
        <button class="toggle-full" on:click={() => (showFull = !showFull)}>
          {showFull ? 'Show less' : 'Show more'}
        </button>
      {/if}
    </div>

    {#if prompt.tags && prompt.tags.length > 0}
      <div class="tags">
        {#each prompt.tags as tag}
          <span class="tag">{tag}</span>
        {/each}
      </div>
    {/if}

    <div class="actions">
      <button class="copy-btn" on:click={copyToClipboard}>
        {copyFeedback ? '✓ Copied!' : 'Copy'}
      </button>
      <button class="edit-btn" on:click={startEdit}>Edit</button>
      <button class="delete-btn" on:click={handleDelete}>Delete</button>
    </div>
  </div>
{/if}

<style>
  .card {
    background: linear-gradient(135deg, #C8E6C9 0%, #BBDEFB 100%);
    border: 3px solid #66BB6A;
    padding: 20px;
    box-shadow: 8px 8px 0 rgba(102, 187, 106, 0.4),
                16px 16px 0 rgba(66, 165, 245, 0.2);
    transition: all 0.15s;
    position: relative;
    overflow: hidden;
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 80px;
    height: 80px;
    background:
      linear-gradient(45deg, transparent 48%, #66BB6A 48%, #66BB6A 52%, transparent 52%),
      linear-gradient(-45deg, transparent 48%, #66BB6A 48%, #66BB6A 52%, transparent 52%);
    background-size: 10px 10px;
    opacity: 0.1;
  }

  .card:hover {
    transform: translate(-2px, -2px);
    box-shadow: 10px 10px 0 rgba(102, 187, 106, 0.5),
                18px 18px 0 rgba(66, 165, 245, 0.3);
  }

  .card.dark {
    background: linear-gradient(135deg, #1a3a1a 0%, #1a2a4a 100%);
    border-color: #00ff88;
    box-shadow: 8px 8px 0 rgba(0, 255, 136, 0.3),
                16px 16px 0 rgba(255, 0, 127, 0.2);
  }

  .card.dark::before {
    background:
      linear-gradient(45deg, transparent 48%, #00ff88 48%, #00ff88 52%, transparent 52%),
      linear-gradient(-45deg, transparent 48%, #00ff88 48%, #00ff88 52%, transparent 52%);
    opacity: 0.15;
  }

  .card.dark:hover {
    box-shadow: 10px 10px 0 rgba(0, 255, 136, 0.4),
                18px 18px 0 rgba(255, 0, 127, 0.3);
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    padding-bottom: 10px;
    border-bottom: 3px dashed #42A5F5;
  }

  .card.dark .header {
    border-bottom-color: #ff00ff;
  }

  .label {
    display: inline-block;
    background: #FFF9C4;
    color: #2d5016;
    padding: 6px 12px;
    border: 2px solid #F9A825;
    font-size: 0.85rem;
    font-weight: 700;
    margin-right: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .card.dark .label {
    background: #2a2a4a;
    color: #00ff88;
    border-color: #00ff88;
  }

  .date {
    font-size: 0.8rem;
    color: #555;
    font-weight: 600;
  }

  .card.dark .date {
    color: #00ffff;
  }

  .favorite {
    background: none;
    border: 2px solid #F9A825;
    font-size: 1.3rem;
    cursor: pointer;
    padding: 4px 8px;
    color: #F9A825;
    font-weight: bold;
    box-shadow: 3px 3px 0 rgba(249, 168, 37, 0.3);
    transition: all 0.1s;
  }

  .favorite:hover {
    background: #FFF9C4;
    box-shadow: 4px 4px 0 rgba(249, 168, 37, 0.5);
  }

  .card.dark .favorite {
    border-color: #ffff00;
    color: #ffff00;
    box-shadow: 3px 3px 0 rgba(255, 255, 0, 0.3);
  }

  .card.dark .favorite:hover {
    background: rgba(255, 255, 0, 0.2);
    box-shadow: 4px 4px 0 rgba(255, 255, 0, 0.5);
  }

  .content {
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    line-height: 1.6;
    color: #2c3e50;
    font-size: 0.95rem;
  }

  .card.dark p {
    color: #e0e0e0;
  }

  .truncated {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }

  .toggle-full {
    background: #E0FFE0;
    border: 2px solid #66BB6A;
    color: #2d5016;
    cursor: pointer;
    padding: 6px 10px;
    margin-top: 8px;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    box-shadow: 3px 3px 0 rgba(102, 187, 106, 0.3);
    transition: all 0.1s;
  }

  .toggle-full:hover {
    box-shadow: 4px 4px 0 rgba(102, 187, 106, 0.5);
    transform: translate(-1px, -1px);
  }

  .card.dark .toggle-full {
    background: #1a3a1a;
    border-color: #00ff88;
    color: #00ff88;
    box-shadow: 3px 3px 0 rgba(0, 255, 136, 0.3);
  }

  .card.dark .toggle-full:hover {
    background: rgba(0, 255, 136, 0.1);
    box-shadow: 4px 4px 0 rgba(0, 255, 136, 0.5);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
    padding: 10px;
    background: rgba(255, 255, 255, 0.4);
    border-left: 4px solid #42A5F5;
  }

  .card.dark .tags {
    background: rgba(0, 255, 136, 0.05);
    border-left-color: #ff00ff;
  }

  .tag {
    background: #BBDEFB;
    padding: 4px 10px;
    border: 2px solid #42A5F5;
    font-size: 0.75rem;
    color: #003d82;
    font-weight: 600;
    text-transform: uppercase;
    box-shadow: 2px 2px 0 rgba(66, 165, 245, 0.3);
  }

  .card.dark .tag {
    background: #1a2a4a;
    border-color: #00ffff;
    color: #00ffff;
    box-shadow: 2px 2px 0 rgba(0, 255, 255, 0.3);
  }

  .actions {
    display: flex;
    gap: 10px;
  }

  button {
    padding: 10px 16px;
    border: 3px solid;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    transition: all 0.1s;
    box-shadow: 4px 4px 0 currentColor;
    font-family: 'Courier New', monospace;
  }

  .copy-btn {
    background: #A5D6A7;
    color: white;
    border-color: #2E7D32;
    flex: 1;
  }

  .copy-btn:hover {
    background: #81C784;
    box-shadow: 5px 5px 0 rgba(46, 125, 50, 0.5);
    transform: translate(-1px, -1px);
  }

  .copy-btn:active {
    transform: translate(1px, 1px);
    box-shadow: 2px 2px 0 rgba(46, 125, 50, 0.3);
  }

  .card.dark .copy-btn {
    background: #00aa44;
    color: #000;
    border-color: #00ff88;
    box-shadow: 4px 4px 0 #00ff88;
  }

  .card.dark .copy-btn:hover {
    background: #00dd55;
    box-shadow: 5px 5px 0 rgba(0, 255, 136, 0.6);
  }

  .delete-btn {
    background: #FFB3BA;
    color: #8B0000;
    border-color: #8B0000;
  }

  .delete-btn:hover {
    background: #FF8A8F;
    box-shadow: 5px 5px 0 rgba(139, 0, 0, 0.5);
    transform: translate(-1px, -1px);
  }

  .delete-btn:active {
    transform: translate(1px, 1px);
    box-shadow: 2px 2px 0 rgba(139, 0, 0, 0.3);
  }

  .card.dark .delete-btn {
    background: #ff0055;
    color: #000;
    border-color: #ff00ff;
    box-shadow: 4px 4px 0 #ff00ff;
  }

  .card.dark .delete-btn:hover {
    background: #ff3377;
    box-shadow: 5px 5px 0 rgba(255, 0, 127, 0.6);
  }

  .edit-btn {
    background: #FFE082;
    color: #F9A825;
    border-color: #F9A825;
    flex: 1;
  }

  .edit-btn:hover {
    background: #FFD54F;
    box-shadow: 5px 5px 0 rgba(249, 168, 37, 0.5);
    transform: translate(-1px, -1px);
  }

  .card.dark .edit-btn {
    background: #1a3a2a;
    color: #00ffaa;
    border-color: #00ffaa;
    box-shadow: 4px 4px 0 #00ffaa;
  }

  .card.dark .edit-btn:hover {
    background: #1a5a3a;
    box-shadow: 5px 5px 0 rgba(0, 255, 170, 0.6);
  }

  .card.edit-mode {
    background: #FFF9C4;
    border: 4px solid #F9A825;
    padding: 20px;
  }

  .card.edit-mode.dark {
    background: #0f1e3a;
    border-color: #00ffff;
  }

  .edit-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 3px solid #F9A825;
  }

  .card.dark .edit-header {
    border-bottom-color: #00ffff;
  }

  .edit-header h3 {
    margin: 0;
    font-size: 1.2rem;
    color: #2d5016;
    text-transform: uppercase;
    font-weight: 700;
    font-family: 'Courier New', monospace;
  }

  .card.dark .edit-header h3 {
    color: #00ffff;
  }

  .close-edit {
    background: none;
    border: 2px solid #F9A825;
    color: #F9A825;
    padding: 4px 10px;
    font-size: 1.5rem;
    cursor: pointer;
    font-weight: bold;
    box-shadow: 2px 2px 0 rgba(249, 168, 37, 0.3);
  }

  .card.dark .close-edit {
    border-color: #00ffff;
    color: #00ffff;
    box-shadow: 2px 2px 0 rgba(0, 255, 255, 0.3);
  }

  .card.edit-mode .form-group {
    margin-bottom: 16px;
  }

  .card.edit-mode label {
    display: block;
    margin-bottom: 6px;
    font-weight: 700;
    color: #2d5016;
    text-transform: uppercase;
    font-size: 0.85rem;
    font-family: 'Courier New', monospace;
  }

  .card.dark .form-group label {
    color: #00ff88;
  }

  .card.edit-mode input,
  .card.edit-mode textarea {
    width: 100%;
    padding: 10px;
    border: 3px solid #66BB6A;
    font-family: 'Courier New', monospace;
    font-size: 0.95rem;
    background: #FFFACD;
    color: #2c3e50;
  }

  .card.dark .edit-mode input,
  .card.dark .edit-mode textarea {
    background: #0f1e3a;
    color: #00ffff;
    border-color: #00ff88;
  }

  .card.edit-mode input:focus,
  .card.edit-mode textarea:focus {
    outline: none;
    box-shadow: 4px 4px 0 rgba(102, 187, 106, 0.4);
  }

  .card.dark .edit-mode input:focus,
  .card.dark .edit-mode textarea:focus {
    box-shadow: 4px 4px 0 rgba(0, 255, 136, 0.4);
  }

  .tag-input-group {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
  }

  .tag-input-group input {
    flex: 1;
  }

  .tag-input-group button {
    padding: 10px 16px;
    background: #A5D6A7;
    color: #1B5E20;
    border: 2px solid #66BB6A;
    cursor: pointer;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.85rem;
    box-shadow: 3px 3px 0 rgba(102, 187, 106, 0.3);
    transition: all 0.1s;
    font-family: 'Courier New', monospace;
  }

  .card.dark .tag-input-group button {
    background: #00aa44;
    color: #000;
    border-color: #00ff88;
    box-shadow: 3px 3px 0 rgba(0, 255, 136, 0.3);
  }

  .edit-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 10px;
  }

  .tag-item {
    background: #E0FFE0;
    color: #2d5016;
    padding: 6px 10px;
    border: 2px solid #66BB6A;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    box-shadow: 2px 2px 0 rgba(102, 187, 106, 0.3);
  }

  .card.dark .tag-item {
    background: #1a3a1a;
    color: #00ff88;
    border-color: #00ff88;
  }

  .tag-item button {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    padding: 0;
    font-size: 1.1rem;
    font-weight: bold;
    line-height: 1;
  }

  .edit-actions {
    display: flex;
    gap: 10px;
    margin-top: 20px;
  }

  .save-btn,
  .cancel-btn {
    flex: 1;
    padding: 12px;
    border: 3px solid;
    cursor: pointer;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-size: 0.9rem;
    box-shadow: 4px 4px 0;
    transition: all 0.1s;
    font-family: 'Courier New', monospace;
  }

  .save-btn {
    background: #A5D6A7;
    color: #1B5E20;
    border-color: #2E7D32;
    box-shadow: 4px 4px 0 rgba(46, 125, 50, 0.4);
  }

  .save-btn:hover {
    box-shadow: 5px 5px 0 rgba(46, 125, 50, 0.5);
    transform: translate(-1px, -1px);
  }

  .cancel-btn {
    background: #FFB3BA;
    color: #8B0000;
    border-color: #8B0000;
    box-shadow: 4px 4px 0 rgba(139, 0, 0, 0.3);
  }

  .cancel-btn:hover {
    box-shadow: 5px 5px 0 rgba(139, 0, 0, 0.5);
    transform: translate(-1px, -1px);
  }

  .card.dark .save-btn {
    background: #00aa44;
    color: #000;
    border-color: #00ff88;
    box-shadow: 4px 4px 0 rgba(0, 255, 136, 0.4);
  }

  .card.dark .cancel-btn {
    background: #ff0055;
    color: #000;
    border-color: #ff00ff;
    box-shadow: 4px 4px 0 rgba(255, 0, 127, 0.4);
  }
</style>
