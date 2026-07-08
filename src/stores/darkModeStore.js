import { writable } from 'svelte/store'

function createDarkModeStore() {
  const { subscribe, set } = writable(false)

  // Load from localStorage on init
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('darkMode')
    if (stored !== null) {
      set(JSON.parse(stored))
    }
  }

  return {
    subscribe,
    toggle: () => {
      let value
      const unsubscribe = subscribe((v) => (value = v))()
      const newValue = !value
      set(newValue)
      localStorage.setItem('darkMode', JSON.stringify(newValue))
    },
  }
}

export const darkMode = createDarkModeStore()
