/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

const portfolioLight = {
  dark: false,
  colors: {
    background: '#ffffff',
    surface: '#ffffff',
    primary: '#1557a0',
    secondary: '#0f2742',
    accent: '#1976d2',
    error: '#c0392b',
    info: '#1976d2',
    success: '#1e7f4f',
    warning: '#b26a00',
    'on-background': '#0f2742',
    'on-surface': '#0f2742',
    'on-primary': '#ffffff',
  },
}

const portfolioDark = {
  dark: true,
  colors: {
    background: '#0d1a2d',
    surface: '#13243b',
    primary: '#4d9fef',
    secondary: '#e8eef6',
    accent: '#4d9fef',
    error: '#ef6d62',
    info: '#4d9fef',
    success: '#57c08a',
    warning: '#e0a74a',
    'on-background': '#e8eef6',
    'on-surface': '#e8eef6',
    'on-primary': '#07121f',
  },
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'portfolioLight',
    themes: { portfolioLight, portfolioDark },
  },
  defaults: {
    VCard: { flat: true },
    VTextField: { variant: 'outlined', density: 'comfortable', color: 'primary' },
    VTextarea: { variant: 'outlined', density: 'comfortable', color: 'primary' },
  },
})
