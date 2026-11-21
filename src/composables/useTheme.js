/**
 * Colour-scheme handling.
 *
 * First visit  -> follow the visitor's OS setting.
 * Manual click -> remember that choice in localStorage and stop following the OS.
 */
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useTheme as useVuetifyTheme } from 'vuetify'

const STORAGE_KEY = 'portfolio-theme'
const LIGHT = 'portfolioLight'
const DARK = 'portfolioDark'

// Module-level so every component shares one source of truth.
const current = ref(LIGHT)
const hasManualChoice = ref(false)
let initialised = false

function safeRead() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // private mode / blocked storage
  }
}

function safeWrite(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* non-fatal: the toggle still works for this session */
  }
}

function systemPrefersDark() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

export function useAppTheme() {
  const vuetifyTheme = useVuetifyTheme()
  let media = null

  const isDark = computed(() => current.value === DARK)

  function apply(name) {
    current.value = name
    // Vuetify 3.8 renamed `global.name` to `change()`; support both.
    if (typeof vuetifyTheme.change === 'function') {
      vuetifyTheme.change(name)
    } else {
      vuetifyTheme.global.name.value = name
    }
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = name === DARK ? 'dark' : 'light'
      document.documentElement.style.colorScheme = name === DARK ? 'dark' : 'light'
    }
  }

  function toggle() {
    hasManualChoice.value = true
    const next = isDark.value ? LIGHT : DARK
    safeWrite(next)
    apply(next)
  }

  function onSystemChange(event) {
    // Only follow the OS while the visitor has not chosen for themselves.
    if (hasManualChoice.value) return
    apply(event.matches ? DARK : LIGHT)
  }

  onMounted(() => {
    if (!initialised) {
      const stored = safeRead()
      if (stored === LIGHT || stored === DARK) {
        hasManualChoice.value = true
        apply(stored)
      } else {
        apply(systemPrefersDark() ? DARK : LIGHT)
      }
      initialised = true
    } else {
      apply(current.value)
    }

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      media = window.matchMedia('(prefers-color-scheme: dark)')
      if (media.addEventListener) media.addEventListener('change', onSystemChange)
      else if (media.addListener) media.addListener(onSystemChange) // older Safari
    }
  })

  onUnmounted(() => {
    if (!media) return
    if (media.removeEventListener) media.removeEventListener('change', onSystemChange)
    else if (media.removeListener) media.removeListener(onSystemChange)
  })

  return { isDark, toggle, current }
}

// Keep <html data-theme> in sync even if something changes `current` directly.
watch(current, (name) => {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = name === DARK ? 'dark' : 'light'
  }
})
