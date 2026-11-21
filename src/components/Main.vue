<template>
  <div>
    <div v-if="loading" class="page-loader">
      <div class="loader-mark">Maria Desiree Paran</div>
      <div class="loader-bar"><span></span></div>
    </div>

    <template v-else>
      <!-- ============ HERO ============ -->
      <section class="hero page-shell" id="home">
        <div class="hero-grid">
          <div class="hero-text">
            <div class="eyebrow hero-eyebrow">
              Maria Desiree Paran <span class="sep">/</span> Software Engineer
            </div>

            <h1 class="hero-title">
              <span class="line">Good interfaces.</span>
              <span class="line accent">Clear thinking.</span>
              <span class="line">Useful code.</span>
            </h1>

            <p class="hero-copy">
              I build the websites and web apps that businesses run on — the
              parts customers use, and the systems behind them. I care about
              making complicated things feel simple.
            </p>

            <div class="hero-actions">
              <v-btn href="#projects" class="btn-solid" elevation="0">
                See my work
                <v-icon class="btn-icon-trail">mdi-arrow-down</v-icon>
              </v-btn>
              <v-btn
                :href="resume.file"
                :download="resume.downloadName"
                class="btn-ghost"
                elevation="0"
              >
                Download résumé
                <v-icon class="btn-icon-trail">mdi-tray-arrow-down</v-icon>
              </v-btn>
            </div>

          </div>

          <!-- Terminal -->
          <div class="terminal" aria-hidden="true">
            <div class="terminal-bar">
              <div class="terminal-dots">
                <span class="terminal-dot"></span>
                <span class="terminal-dot"></span>
                <span class="terminal-dot"></span>
              </div>
              <span class="terminal-path">~/desiree</span>
              <span class="terminal-shell">zsh</span>
            </div>

            <div class="terminal-body">
              <div
                v-for="(line, i) in visibleLines"
                :key="i"
                class="terminal-line"
                :class="line.blank ? 'terminal-blank' : ''"
              >
                <template v-if="!line.blank">
                  <template v-if="line.type === 'cmd'">
                    <span class="terminal-prompt">$</span><span class="terminal-cmd">{{ line.text }}</span>
                  </template>
                  <template v-else>
                    <span class="terminal-out" :class="line.accent ? 'accent' : ''">
                      <span v-if="line.bullet" class="terminal-bullet">●</span>{{ line.text }}
                    </span>
                  </template>
                </template>
              </div>

              <div v-if="typingDone" class="terminal-line">
                <span class="terminal-prompt">$</span><span class="terminal-cursor"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ============ SELECTED WORK ============ -->
      <section class="section page-shell" id="projects">
        <div class="section-head reveal">
          <span class="section-index">01</span>
          <div>
            <h2 class="section-title">Selected Work</h2>
            <p class="section-note">
              Projects I've built on my own time — what each one does, and the
              thinking behind how it was put together.
            </p>
          </div>
        </div>

        <div class="project-grid">
          <v-card
            v-for="(project, i) in projects"
            :key="project.title"
            class="project-card reveal"
            :style="{ '--i': i }"
          >
            <div class="project-thumb-wrap">
              <v-img
                :src="project.image"
                height="220"
                class="project-thumb"
                cover
                :alt="project.title"
              />

              <a
                v-if="project.link && project.link !== '#'"
                class="project-launch"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`View ${project.title} (opens in a new tab)`"
                :title="`View ${project.title}`"
              >
                <v-icon size="18">mdi-arrow-top-right</v-icon>
              </a>

              <span
                v-else
                class="project-launch is-disabled"
                :title="`${project.title} is not publicly available`"
                aria-hidden="true"
              >
                <v-icon size="18">mdi-lock-outline</v-icon>
              </span>
            </div>

            <div class="project-body">
              <div class="project-meta-row">
                <span class="project-status">{{ project.subtitle }}</span>
                <span class="project-number">{{ String(i + 1).padStart(2, '0') }}</span>
              </div>

              <h3 class="project-title">{{ project.title }}</h3>
              <div class="project-role">{{ project.role }}</div>
              <p class="project-desc">{{ project.description }}</p>

              <div class="project-tools">
                <v-chip
                  v-for="tool in project.tools"
                  :key="tool"
                  class="project-tool-chip"
                  variant="outlined"
                  size="small"
                >
                  {{ tool }}
                </v-chip>
              </div>

              <div
                v-if="!project.link || project.link === '#'"
                class="project-unavailable"
              >
                Not publicly available
              </div>
            </div>
          </v-card>
        </div>
      </section>

      <!-- ============ SKILLS ============ -->
      <section class="section page-shell" id="skills">
        <div class="section-head reveal">
          <span class="section-index">02</span>
          <div>
            <h2 class="section-title">Skills</h2>
            <p class="section-note">
              The tools I work with, grouped by what they're used for.
            </p>
          </div>
        </div>

        <div
          v-for="(group, gi) in skillGroups"
          :key="group.group"
          class="skill-group reveal"
          :style="{ '--i': gi }"
        >
          <div class="skill-group-head">
            <span class="skill-group-marker"></span>
            <span class="skill-group-name">{{ group.group }}</span>
            <span class="skill-group-desc">{{ group.description }}</span>
            <span class="skill-group-count">{{ group.skills.length }}</span>
          </div>

          <div class="skill-grid">
            <div
              v-for="skill in group.skills"
              :key="skill.name"
              class="skill-item"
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
      </section>

      <!-- ============ RESUME ============ -->
      <section class="section page-shell" id="resume">
        <div class="section-head reveal">
          <span class="section-index">03</span>
          <div>
            <h2 class="section-title">Résumé</h2>
            <p class="section-note">
              The full picture — experience, education and the details that don't
              fit on a project card.
            </p>
          </div>
        </div>

        <div class="resume-card reveal">
          <div class="resume-main">
            <div class="resume-file-row">
              <span class="resume-file-icon">
                <v-icon>mdi-file-document-outline</v-icon>
              </span>
              <div>
                <div class="resume-file-name">{{ resume.downloadName }}</div>
                <div class="resume-file-meta">PDF · Updated {{ resume.updated }}</div>
              </div>
            </div>

            <p class="resume-copy">
              Download a copy to read offline, or open it in a new tab to skim first.
              Happy to send a tailored version if you're hiring for something specific.
            </p>

            <div class="resume-actions">
              <v-btn
                :href="resume.file"
                :download="resume.downloadName"
                class="btn-solid"
                elevation="0"
              >
                Download résumé
                <v-icon class="btn-icon-trail">mdi-tray-arrow-down</v-icon>
              </v-btn>
              <v-btn
                :href="resume.file"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-ghost"
                elevation="0"
              >
                Open in new tab
                <v-icon class="btn-icon-trail">mdi-open-in-new</v-icon>
              </v-btn>
            </div>

            <!-- Shown only while the PDF has not been added yet -->
            <div v-if="resumeMissing" class="resume-missing">
              No file found at <code>public{{ resume.file }}</code> yet — save your
              PDF there and these buttons will start working. Nothing else to change.
            </div>
          </div>

          <aside class="resume-aside">
            <div class="resume-aside-title">At a glance</div>
            <div
              v-for="item in resume.highlights"
              :key="item.label"
              class="resume-highlight"
            >
              <div class="resume-highlight-label">{{ item.label }}</div>
              <div class="resume-highlight-value">{{ item.value }}</div>
            </div>
          </aside>
        </div>
      </section>

      <!-- ============ CONTACT ============ -->
      <section class="section page-shell" id="contact">
        <div class="section-head reveal">
          <span class="section-index">04</span>
          <div>
            <h2 class="section-title">Contact</h2>
          </div>
        </div>

        <div class="contact-grid">
          <div class="contact-aside reveal" :style="{ '--i': 0 }">
            <h3 class="contact-aside-title">Let's build something worth using.</h3>
            <p class="contact-aside-copy">
              Open to roles, freelance work, and good conversations about
              software engineering. I usually reply within a day or two.
            </p>

            <div class="contact-direct">
              <a
                v-for="item in footerItems"
                :key="item.title"
                class="contact-direct-item"
                :href="item.href"
                :target="item.href.startsWith('mailto:') ? '_self' : '_blank'"
                rel="noopener noreferrer"
              >
                <v-icon>{{ item.icon }}</v-icon>
                {{ item.title }}
              </a>
            </div>
          </div>

          <v-card class="contact-form-card reveal" :style="{ '--i': 1 }">
            <v-form class="contact-form" @submit.prevent="submitMessage">
              <v-text-field v-model="contactForm.subject" label="Subject" class="mb-3" />
              <v-text-field v-model="contactForm.name" label="Your name" class="mb-3" />
              <v-text-field v-model="contactForm.email" label="Your email" type="email" class="mb-3" />
              <v-textarea v-model="contactForm.message" label="Your message" rows="5" class="mb-3" />

              <v-btn
                :loading="sending"
                type="submit"
                class="btn-solid"
                elevation="0"
                block
              >
                Send message
              </v-btn>

              <div
                v-if="sendStatus"
                class="form-status"
                :class="sendStatus === 'Message sent successfully!' ? 'is-ok' : 'is-err'"
              >
                {{ sendStatus }}
              </div>
            </v-form>
          </v-card>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import {
  projects,
  skillGroups,
  footerItems,
  resume,
  contactForm,
  sending,
  sendStatus,
  submitMessage,
} from '@/assets/js/script.js'

const loading = ref(true)
const resumeMissing = ref(false)
let observer = null

/* ---------- Hero terminal ---------- */

const terminalLines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Maria Desiree Paran' },
  { blank: true },
  { type: 'cmd', text: 'cat focus.txt' },
  { type: 'out', text: 'software engineering', accent: true },
  { type: 'out', text: 'clear interactions', accent: true },
  { type: 'out', text: 'maintainable code', accent: true },
  { blank: true },
  { type: 'cmd', text: 'status --now' },
  { type: 'out', text: 'open to conversations', bullet: true },
]

const revealed = ref(0)
const typingDone = ref(false)
const visibleLines = computed(() => terminalLines.slice(0, revealed.value))
let lineTimer = null

function runTerminal() {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // No animation when motion is reduced — show the finished session.
  if (reduced) {
    revealed.value = terminalLines.length
    typingDone.value = true
    return
  }

  const step = () => {
    if (revealed.value >= terminalLines.length) {
      typingDone.value = true
      return
    }
    revealed.value += 1
    const line = terminalLines[revealed.value - 1]
    // Commands pause a touch longer than the output they produce.
    const delay = line.blank ? 90 : line.type === 'cmd' ? 320 : 150
    lineTimer = setTimeout(step, delay)
  }

  lineTimer = setTimeout(step, 260)
}

onMounted(() => {
  checkResume()

  const timer = setTimeout(async () => {
    loading.value = false
    await nextTick()
    setupReveal()
    runTerminal()
  }, 900)

  onUnmounted(() => {
    clearTimeout(timer)
    clearTimeout(lineTimer)
    if (observer) observer.disconnect()
  })
})

/**
 * The résumé PDF is dropped in by hand, so it may not be there yet.
 * A HEAD request tells us whether to show the "add your file" hint.
 */
async function checkResume() {
  try {
    const res = await fetch(resume.file, { method: 'HEAD' })
    const type = res.headers.get('content-type') || ''
    // A dev server rewrites unknown paths to index.html, so a 200 that
    // returns HTML still means the PDF is absent.
    resumeMissing.value = !res.ok || type.includes('text/html')
  } catch {
    resumeMissing.value = true
  }
}

function setupReveal() {
  const targets = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'))
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  )

  targets.forEach((el) => observer.observe(el))
}
</script>
