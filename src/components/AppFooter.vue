<template>
  <v-footer class="custom-footer">
    <div class="footer-inner">
      <span class="footer-text">
        &copy; {{ year }} Maria Desiree Paran &mdash; Software Engineer
      </span>

      <div class="footer-socials">
        <a
          v-for="item in items"
          :key="item.title"
          class="social-link"
          :href="item.href"
          rel="noopener noreferrer"
          :target="item.href.startsWith('mailto:') ? '_self' : '_blank'"
          :aria-label="item.title"
          :data-tip="item.title"
        >
          <v-icon :icon="item.icon" :size="20" />
        </a>
      </div>
    </div>
  </v-footer>
</template>

<script setup>
import { footerItems as items } from '@/assets/js/script.js'
const year = new Date().getFullYear()
</script>
