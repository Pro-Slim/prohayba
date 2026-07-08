import { writable } from 'svelte/store'
import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'prompts'

function createPromptStore() {
  const { subscribe, set, update } = writable([])

  // Load from localStorage on init
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      set(JSON.parse(stored))
    }
  }

  return {
    subscribe,
    add: (promptData) => {
      const prompt = {
        id: uuidv4(),
        content: promptData.content,
        tags: promptData.tags || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isFavorite: false,
      }

      update((items) => {
        const updated = [prompt, ...items]
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    },
    remove: (id) => {
      update((items) => {
        const updated = items.filter((p) => p.id !== id)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    },
    update: (id, promptData) => {
      update((items) => {
        const updated = items.map((p) =>
          p.id === id
            ? {
                ...p,
                ...promptData,
                updatedAt: new Date().toISOString(),
              }
            : p
        )
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    },
    toggleFavorite: (id) => {
      update((items) => {
        const updated = items.map((p) =>
          p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
        )
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    },
  }
}

export const prompts = createPromptStore()
