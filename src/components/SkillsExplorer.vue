<template>
  <div class="skill-explorer" :class="{ 'is-list': view === 'list' }">
    <div class="skill-bar reveal" role="toolbar" aria-label="Skills toolbar">
      <!-- Search -->
      <label class="skill-search">
        <v-icon icon="mdi-magnify" class="skill-search-icon" />
        <input
          v-model="query"
          type="search"
          class="skill-input"
          placeholder="Search skills"
          aria-label="Search skills"
          @keydown.esc.stop="query = ''"
        />
      </label>

      <!-- Filter -->
      <div class="skill-menu-wrap">
        <button
          type="button"
          class="skill-btn"
          :class="{ 'is-active': selected.length > 0 }"
          data-tip="Filter by category"
          aria-haspopup="menu"
          :aria-expanded="openMenu === 'filter'"
          @click="toggleMenu('filter')"
        >
          <v-icon icon="mdi-tune-variant" />
          <span class="skill-btn-label">{{ filterLabel }}</span>
        </button>
        <div v-if="openMenu === 'filter'" class="skill-menu" role="menu">
          <button
            v-for="g in skillGroups"
            :key="g.group"
            type="button"
            class="skill-menu-item"
            role="menuitemcheckbox"
            :aria-checked="selected.includes(g.group)"
            @click="toggleGroup(g.group)"
          >
            <span class="skill-check" :class="{ on: selected.includes(g.group) }">
              <v-icon icon="mdi-check" />
            </span>
            <span class="skill-menu-text">{{ g.group }}</span>
            <span class="skill-menu-count">{{ g.skills.length }}</span>
          </button>
          <button
            v-if="selected.length"
            type="button"
            class="skill-menu-clear"
            @click="selected = []"
          >Clear filter</button>
        </div>
      </div>

      <!-- Sort -->
      <div class="skill-menu-wrap">
        <button
          type="button"
          class="skill-btn"
          :class="{ 'is-active': sort !== 'default' }"
          data-tip="Sort skills"
          aria-haspopup="menu"
          :aria-expanded="openMenu === 'sort'"
          @click="toggleMenu('sort')"
        >
          <v-icon icon="mdi-swap-vertical" />
          <span class="skill-btn-label">{{ sortLabel }}</span>
        </button>
        <div v-if="openMenu === 'sort'" class="skill-menu" role="menu">
          <button
            v-for="o in sortOptions"
            :key="o.id"
            type="button"
            class="skill-menu-item"
            role="menuitemradio"
            :aria-checked="sort === o.id"
            @click="sort = o.id; openMenu = null"
          >
            <span class="skill-menu-text">{{ o.label }}</span>
            <v-icon v-if="sort === o.id" icon="mdi-check" class="skill-menu-tick" />
          </button>
        </div>
      </div>

      <button
        v-if="isDirty"
        type="button"
        class="skill-btn"
        data-tip="Clear search, filter and sort"
        @click="reset"
      >
        <v-icon icon="mdi-restore" />
        <span class="skill-btn-label">Reset</span>
      </button>

      <span class="skill-spacer"></span>

      <span class="skill-count">
        <v-icon icon="mdi-shape-outline" />
        {{ matchCount }} {{ matchCount === 1 ? 'skill' : 'skills' }}
      </span>

      <span class="skill-divider" aria-hidden="true"></span>

      <div class="skill-seg" role="group" aria-label="View">
        <button
          v-for="v in views"
          :key="v.id"
          type="button"
          class="skill-btn is-icon"
          :class="{ 'is-on': view === v.id }"
          :aria-pressed="view === v.id"
          :aria-label="v.label"
          :data-tip="v.label"
          @click="view = v.id"
        >
          <v-icon :icon="v.icon" />
        </button>
      </div>
    </div>

    <p v-if="!matchCount" class="skill-empty" role="status">
      No skills match your filters.
    </p>

    <!-- Cards / list: every group stays rendered (hidden when empty) so the
         reveal observer keeps the elements it already knows about.
         List view scrolls inside a fixed height; cards flow normally. -->
    <div class="skill-groups" :class="{ 'is-scroll': view === 'list' }">
    <div
      v-for="(group, gi) in skillView"
      v-show="view !== 'table' && group.items.length"
      :key="group.group"
      class="skill-group reveal"
      :style="{ '--i': gi }"
    >
      <div class="skill-group-head">
        <span class="skill-group-marker"></span>
        <span class="skill-group-name">{{ group.group }}</span>
        <span class="skill-group-desc">{{ group.description }}</span>
        <span class="skill-group-count">{{ group.items.length }}</span>
      </div>

      <div
        class="skill-grid"
        :style="{ '--cols': group.items.length === 6 ? 3 : Math.min(group.items.length, 4) }"
      >
        <div
          v-for="(skill, si) in group.items"
          :key="skill.name"
          class="skill-item"
          :style="{ '--c': si }"
        >
          <span class="skill-icon-wrap">
            <v-icon :icon="skill.icon" class="skill-icon" />
          </span>
          <div>
            <div class="skill-label">{{ skill.name }}</div>
            <div class="skill-desc">{{ skill.desc }}</div>
          </div>
        </div>
      </div>
    </div>
    </div>

    <!-- Table -->
    <div v-if="view === 'table' && matchCount" class="skill-table-wrap">
      <table class="skill-table">
        <thead>
          <tr>
            <th>Skill</th>
            <th>Category</th>
            <th class="col-desc">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="skill in flatItems" :key="skill.name">
            <td>
              <span class="skill-table-name">
                <span class="skill-icon-wrap">
                  <v-icon :icon="skill.icon" class="skill-icon" />
                </span>
                <span class="skill-label">{{ skill.name }}</span>
              </span>
            </td>
            <td class="skill-table-cat">{{ skill.group }}</td>
            <td class="col-desc skill-desc">{{ skill.desc }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { skillGroups } from '@/assets/js/script.js'

const view = ref('grid')
const selected = ref([])
const sort = ref('default')
const query = ref('')

const views = [
  { id: 'list', icon: 'mdi-format-list-bulleted', label: 'List view' },
  { id: 'grid', icon: 'mdi-view-grid-outline', label: 'Card view' },
  { id: 'table', icon: 'mdi-table', label: 'Table view' },
]
const sortOptions = [
  { id: 'default', label: 'Default order' },
  { id: 'az', label: 'A → Z' },
  { id: 'za', label: 'Z → A' },
]

const openMenu = ref(null)

const toggleMenu = (name) => { openMenu.value = openMenu.value === name ? null : name }
const toggleGroup = (name) => {
  selected.value = selected.value.includes(name)
    ? selected.value.filter((g) => g !== name)
    : [...selected.value, name]
}

const filterLabel = computed(() => {
  if (selected.value.length === 0) return 'Filter'
  if (selected.value.length === 1) return selected.value[0]
  return `Filter · ${selected.value.length}`
})
const sortLabel = computed(() =>
  sort.value === 'default' ? 'Sort' : sortOptions.find((o) => o.id === sort.value).label
)
const isDirty = computed(
  () => selected.value.length > 0 || sort.value !== 'default' || query.value.trim() !== ''
)
function reset() {
  selected.value = []
  sort.value = 'default'
  query.value = ''
}

const byName = (a, b) => a.name.localeCompare(b.name)

const skillView = computed(() => {
  const q = query.value.trim().toLowerCase()
  return skillGroups.map((g) => {
    let items = g.skills
    if (selected.value.length && !selected.value.includes(g.group)) items = []
    if (q) items = items.filter((s) => (s.name + ' ' + s.desc).toLowerCase().includes(q))
    if (sort.value === 'az') items = [...items].sort(byName)
    if (sort.value === 'za') items = [...items].sort((a, b) => byName(b, a))
    return { ...g, items }
  })
})

const matchCount = computed(() => skillView.value.reduce((n, g) => n + g.items.length, 0))

const flatItems = computed(() => {
  const all = skillView.value.flatMap((g) => g.items.map((s) => ({ ...s, group: g.group })))
  if (sort.value === 'az') return all.sort(byName)
  if (sort.value === 'za') return all.sort((a, b) => byName(b, a))
  return all
})

// Close an open menu on outside click or Escape.
const onPointerDown = (e) => {
  if (openMenu.value && !e.target.closest?.('.skill-menu-wrap')) openMenu.value = null
}
const onKey = (e) => {
  if (e.key === 'Escape' && openMenu.value) {
    openMenu.value = null
    e.stopPropagation()
  }
}
onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKey, true)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKey, true)
})
</script>
