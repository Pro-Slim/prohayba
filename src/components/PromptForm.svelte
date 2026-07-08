<script>
  import { darkMode } from '../stores/darkModeStore.js'
  import { createEventDispatcher } from 'svelte'

  const dispatch = createEventDispatcher()

  let content = ''
  let tagInput = ''
  let tags = []

  function addTag() {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      tags = [...tags, tagInput.trim()]
      tagInput = ''
    }
  }

  function removeTag(index) {
    tags = tags.filter((_, i) => i !== index)
  }

  function handleSubmit() {
    if (!content.trim()) {
      alert('Please enter content')
      return
    }

    dispatch('submit', {
      content: content.trim(),
      tags,
    })

    content = ''
    tags = []
    tagInput = ''
  }

  function handleKeydown(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit()
    }
  }
</script>

<form on:submit|preventDefault={handleSubmit} class:dark={$darkMode}>
  <div class="form-group">
    <label for="content">Prompt</label>
    <textarea
      id="content"
      placeholder="Paste your prompt here..."
      bind:value={content}
      on:keydown={handleKeydown}
      rows="6"
    />
    <small>Tip: Press Ctrl+Enter to submit</small>
  </div>

  <div class="form-group">
    <label for="tags">Tags</label>
    <div class="tag-input">
      <input
        id="tags"
        type="text"
        placeholder="Add tags (press Enter)"
        bind:value={tagInput}
        on:keydown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            addTag()
          }
        }}
      />
      <button type="button" on:click={addTag}>Add</button>
    </div>

    {#if tags.length > 0}
      <div class="tags-display">
        {#each tags as tag, index}
          <span class="tag">
            {tag}
            <button
              type="button"
              on:click={() => removeTag(index)}
              aria-label="Remove tag"
            >
              ×
            </button>
          </span>
        {/each}
      </div>
    {/if}
  </div>

  <div class="form-actions">
    <button type="submit" class="submit-btn">Save Prompt</button>
  </div>
</form>

<style>
  form {
    background: linear-gradient(135deg, #FFF9C4 0%, #E0FFE0 100%);
    padding: 24px;
    border: 4px solid #F9A825;
    margin-bottom: 25px;
    box-shadow: 10px 10px 0 rgba(249, 168, 37, 0.4),
                20px 20px 0 rgba(102, 187, 106, 0.2);
    position: relative;
    overflow: hidden;
  }

  form::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background:
      repeating-linear-gradient(
        90deg,
        #F9A825 0px,
        #F9A825 8px,
        transparent 8px,
        transparent 16px
      );
  }

  form.dark {
    background: linear-gradient(135deg, #1a2a4a 0%, #1a3a3a 100%);
    border-color: #00ffff;
    box-shadow: 10px 10px 0 rgba(0, 255, 255, 0.3),
                20px 20px 0 rgba(0, 255, 136, 0.2);
  }

  form.dark::before {
    background:
      repeating-linear-gradient(
        90deg,
        #00ffff 0px,
        #00ffff 8px,
        transparent 8px,
        transparent 16px
      );
  }

  .form-group {
    margin-bottom: 22px;
  }

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 800;
    color: #2d5016;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 0.9rem;
    font-family: 'Courier New', monospace;
  }

  form.dark label {
    color: #00ff88;
  }

  input[type='text'],
  textarea {
    width: 100%;
    padding: 12px;
    border: 3px solid;
    font-size: 1rem;
    font-family: 'Courier New', monospace;
    font-weight: 500;
    background: #FFFACD;
  }

  input[type='text'] {
    border-color: #42A5F5;
    box-shadow: 5px 5px 0 rgba(66, 165, 245, 0.3);
  }

  textarea {
    border-color: #66BB6A;
    box-shadow: 5px 5px 0 rgba(102, 187, 106, 0.3);
    resize: vertical;
    min-height: 140px;
  }

  input[type='text']:focus,
  textarea:focus {
    outline: none;
    box-shadow: 7px 7px 0 rgba(102, 187, 106, 0.4),
                14px 14px 0 rgba(66, 165, 245, 0.3);
    transform: translate(-1px, -1px);
  }

  form.dark input[type='text'],
  form.dark textarea {
    background: #0f1e3a;
    color: #00ffff;
  }

  form.dark input[type='text'] {
    border-color: #00ffff;
    box-shadow: 5px 5px 0 rgba(0, 255, 255, 0.3);
  }

  form.dark textarea {
    border-color: #00ff88;
    box-shadow: 5px 5px 0 rgba(0, 255, 136, 0.3);
  }

  form.dark input[type='text']:focus,
  form.dark textarea:focus {
    box-shadow: 7px 7px 0 rgba(0, 255, 136, 0.4),
                14px 14px 0 rgba(0, 255, 255, 0.3);
  }

  small {
    display: block;
    margin-top: 6px;
    color: #555;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .tag-input {
    display: flex;
    gap: 12px;
  }

  .tag-input input {
    flex: 1;
    border-color: #42A5F5;
  }

  .tag-input button {
    padding: 12px 20px;
    background: #BBDEFB;
    color: #003d82;
    border: 3px solid #42A5F5;
    cursor: pointer;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 5px 5px 0 rgba(66, 165, 245, 0.3);
    transition: all 0.1s;
    font-family: 'Courier New', monospace;
  }

  .tag-input button:hover {
    background: #90CAF9;
    box-shadow: 6px 6px 0 rgba(66, 165, 245, 0.5);
    transform: translate(-1px, -1px);
  }

  form.dark .tag-input button {
    background: #0055aa;
    color: #00ffff;
    border-color: #00ffff;
    box-shadow: 5px 5px 0 rgba(0, 255, 255, 0.3);
  }

  form.dark .tag-input button:hover {
    background: #0088dd;
    box-shadow: 6px 6px 0 rgba(0, 255, 255, 0.5);
  }

  .tags-display {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
    padding: 12px;
    background: rgba(255, 255, 255, 0.3);
    border-left: 4px solid #66BB6A;
  }

  form.dark .tags-display {
    background: rgba(0, 255, 136, 0.05);
    border-left-color: #00ffff;
  }

  .tag {
    background: #A5D6A7;
    color: #1B5E20;
    padding: 8px 12px;
    border: 2px solid #66BB6A;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 3px 3px 0 rgba(102, 187, 106, 0.4);
    font-family: 'Courier New', monospace;
  }

  form.dark .tag {
    background: #1a3a1a;
    color: #00ff88;
    border-color: #00ff88;
    box-shadow: 3px 3px 0 rgba(0, 255, 136, 0.4);
  }

  .tag button {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    padding: 0;
    font-size: 1.2rem;
    line-height: 1;
    font-weight: bold;
    transition: all 0.1s;
  }

  .tag button:hover {
    transform: scale(1.2);
  }

  .form-actions {
    display: flex;
    gap: 12px;
  }

  .submit-btn {
    flex: 1;
    padding: 16px;
    background: #A5D6A7;
    color: #1B5E20;
    border: 4px solid #2E7D32;
    font-size: 1.05rem;
    cursor: pointer;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1px;
    box-shadow: 8px 8px 0 rgba(46, 125, 50, 0.4),
                16px 16px 0 rgba(66, 165, 245, 0.2);
    transition: all 0.1s;
    font-family: 'Courier New', monospace;
  }

  .submit-btn:hover {
    background: #81C784;
    box-shadow: 10px 10px 0 rgba(46, 125, 50, 0.5),
                18px 18px 0 rgba(66, 165, 245, 0.3);
    transform: translate(-2px, -2px);
  }

  .submit-btn:active {
    transform: translate(2px, 2px);
    box-shadow: 3px 3px 0 rgba(46, 125, 50, 0.3);
  }

  form.dark .submit-btn {
    background: #00aa44;
    color: #000;
    border-color: #00ff88;
    box-shadow: 8px 8px 0 rgba(0, 255, 136, 0.4),
                16px 16px 0 rgba(0, 255, 255, 0.2);
  }

  form.dark .submit-btn:hover {
    background: #00dd55;
    box-shadow: 10px 10px 0 rgba(0, 255, 136, 0.5),
                18px 18px 0 rgba(0, 255, 255, 0.3);
  }
</style>
