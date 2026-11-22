<template>
  <v-app-bar flat class="navbar" height="68">
    <v-toolbar-title class="navbar-title">
      <a href="#home" class="navbar-brand" aria-label="Desiree Paran — back to top" @click="showMenu = false">
        <v-icon class="mr-2 programmer-icon">mdi-code-tags</v-icon>
        DESIREE PARAN
      </a>
    </v-toolbar-title>

    <v-spacer />

    <div class="navbar-links d-none d-md-flex">
      <v-btn
        v-for="item in navItems"
        :key="item.title"
        :href="item.to"
        variant="text"
        class="navbar-link"
        :class="{ 'is-active': isActive(item.to) }"
        :aria-current="isActive(item.to) ? 'true' : undefined"
      >
        {{ item.title }}
      </v-btn>
    </div>

    <v-btn
      class="theme-toggle"
      icon
      variant="text"
      :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      @click="toggle"
    >
      <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
    </v-btn>

    <div style="position: relative;" class="d-md-none">
      <v-btn
        class="navbar-burger"
        icon
        variant="text"
        @click="showMenu = !showMenu"
        aria-label="Open navigation menu"
      >
        <v-icon>{{ showMenu ? 'mdi-close' : 'mdi-menu' }}</v-icon>
      </v-btn>

      <transition name="fade">
        <div v-if="showMenu" class="navbar-mobile-menu">
          <v-btn
            v-for="item in navItems"
            :key="item.title"
            :href="item.to"
            variant="text"
            class="navbar-link mobile-menu-link"
            :class="{ 'is-active': isActive(item.to) }"
            block
            @click="showMenu = false"
          >
            {{ item.title }}
          </v-btn>
        </div>
      </transition>
    </div>
  </v-app-bar>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { navItems } from '@/data/navigation.js'
import { useAppTheme } from '@/composables/useTheme.js'
import { useActiveSection } from '@/composables/useActiveSection.js'

const showMenu = ref(false)
const { isDark, toggle } = useAppTheme()

// Nav hrefs are hashes like "#skills" — strip the "#" to get the element id.
const sectionIds = navItems.map((i) => i.to.replace('#', ''))
const { activeId } = useActiveSection(sectionIds)

function isActive(href) {
  return activeId.value !== '' && href === `#${activeId.value}`
}

function closeMenuOnScroll() {
  showMenu.value = false
}

function handleClickOutside(event) {
  const burger = document.querySelector('.navbar-burger')
  const menu = document.querySelector('.navbar-mobile-menu')
  if (
    showMenu.value &&
    menu &&
    !menu.contains(event.target) &&
    burger &&
    !burger.contains(event.target)
  ) {
    showMenu.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', closeMenuOnScroll)
  window.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener('scroll', closeMenuOnScroll)
  window.removeEventListener('click', handleClickOutside)
})
</script>
