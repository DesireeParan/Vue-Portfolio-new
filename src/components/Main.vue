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
              I build the web apps businesses run on — the parts customers
              use, and the systems behind them.
            </p>

            <div class="hero-actions">
              <v-btn href="#projects" class="btn-solid" elevation="0">
                See my work
                <v-icon class="btn-icon-trail">mdi-arrow-down</v-icon>
              </v-btn>
              <v-btn
                :href="resume.file"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-ghost"
                elevation="0"
              >
                View résumé
                <v-icon class="btn-icon-trail">mdi-open-in-new</v-icon>
              </v-btn>
            </div>

          </div>

          <!-- Virtual machine console -->
          <div class="terminal vm" aria-hidden="true">
            <div class="terminal-bar vm-bar">
              <span class="vm-title">
                <v-icon class="vm-icon">mdi-monitor</v-icon>desiree-dev
              </span>
              <span class="vm-badge"><span class="vm-badge-dot"></span>Running</span>
              <span class="vm-controls">
                <v-icon class="vm-icon">mdi-power</v-icon>
                <v-icon class="vm-icon">mdi-restore</v-icon>
                <v-icon class="vm-icon">mdi-fullscreen</v-icon>
              </span>
            </div>

            <div class="vm-desktop">
              <div class="vm-win vm-win-profile" :class="{ 'is-in': revealed >= 1 }">
                <div class="vm-win-bar">
                  <span class="vm-win-dots"><i></i><i></i><i></i></span>
                  <span class="vm-win-title">profile</span>
                </div>
                <div class="vm-win-body vm-profile">
                  <span class="vm-avatar">MD</span>
                  <div>
                    <div class="vm-profile-name">Maria Desiree Paran</div>
                    <div class="vm-profile-role">Software Engineer</div>
                    <div class="vm-profile-status">
                      <span class="vm-badge-dot"></span>open to conversations
                    </div>
                  </div>
                </div>
              </div>

              <div class="vm-win vm-win-editor" :class="{ 'is-in': revealed >= 2 }">
                <div class="vm-win-bar">
                  <span class="vm-win-dots"><i></i><i></i><i></i></span>
                  <span class="vm-win-title">focus.md</span>
                </div>
                <div class="vm-win-body vm-code">
                  <div class="vm-code-line"><span class="vm-ln">1</span><span class="vm-h"># focus</span></div>
                  <div class="vm-code-line"><span class="vm-ln">2</span><span class="vm-li">software engineering</span></div>
                  <div class="vm-code-line"><span class="vm-ln">3</span><span class="vm-li">clear interactions</span></div>
                  <div class="vm-code-line">
                    <span class="vm-ln">4</span><span class="vm-li">maintainable code</span><span v-if="typingDone" class="terminal-cursor"></span>
                  </div>
                </div>
              </div>

              <!-- Only shown when the VM is wide enough (see .vm-win-goals in style.css) -->
              <div class="vm-win vm-win-goals" :class="{ 'is-in': revealed >= 3 }">
                <div class="vm-win-bar">
                  <span class="vm-win-dots"><i></i><i></i><i></i></span>
                  <span class="vm-win-title">goals.md</span>
                </div>
                <div class="vm-win-body vm-code">
                  <div class="vm-code-line"><span class="vm-ln">1</span><span class="vm-h"># about</span></div>
                  <div class="vm-code-line"><span class="vm-ln">2</span><span class="vm-li">software engineer</span></div>
                  <div class="vm-code-line"><span class="vm-ln">3</span><span class="vm-li">websites and web apps</span></div>
                  <div class="vm-code-line"><span class="vm-ln">4</span></div>
                  <div class="vm-code-line"><span class="vm-ln">5</span><span class="vm-h"># goals</span></div>
                  <div class="vm-code-line"><span class="vm-ln">6</span><span class="vm-li">make complicated things simple</span></div>
                  <div class="vm-code-line"><span class="vm-ln">7</span><span class="vm-li">write code that lasts</span></div>
                  <div class="vm-code-line"><span class="vm-ln">8</span><span class="vm-li">ship things people use</span></div>
                </div>
              </div>
            </div>

            <div class="vm-taskbar">
              <span class="vm-start"><v-icon class="vm-icon">mdi-view-grid-outline</v-icon></span>
              <span class="vm-task" :class="{ 'is-in': revealed >= 1 }">
                <v-icon class="vm-icon">mdi-account-circle-outline</v-icon>profile
              </span>
              <span class="vm-task" :class="{ 'is-in': revealed >= 2 }">
                <v-icon class="vm-icon">mdi-file-document-outline</v-icon>focus.md
              </span>
              <span class="vm-task vm-task-goals" :class="{ 'is-in': revealed >= 3 }">
                <v-icon class="vm-icon">mdi-target</v-icon>goals.md
              </span>
              <span class="vm-tray">
                <v-icon class="vm-icon">mdi-wifi</v-icon>
                <v-icon class="vm-icon">mdi-volume-high</v-icon>
                <span class="vm-clock">{{ clock }}</span>
              </span>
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
              Built on my own time. What each one does, and how it was put
              together.
            </p>
          </div>
        </div>

        <div class="project-grid">
          <article
            v-for="(project, i) in projects"
            :key="project.title"
            class="project-card reveal"
            :style="{ '--i': i }"
          >
            <div class="project-media" :data-preview="previewState(i)">
              <img
                :src="project.image"
                :alt="project.title"
                class="project-thumb"
                loading="lazy"
              />
              <!--
                Live preview of the deployed project, layered over the static
                thumbnail. It only mounts once the card scrolls into view, and
                if the site never loads (offline, or it starts refusing to be
                framed) the frame stays transparent and the image below shows.
              -->
              <iframe
                v-if="project.live && livePreviews.has(i)"
                :src="project.live"
                class="project-frame"
                :class="{ 'is-ready': loadedPreviews.has(i) }"
                :title="`Live preview of ${project.title}`"
                loading="lazy"
                tabindex="-1"
                aria-hidden="true"
                scrolling="no"
                sandbox="allow-scripts allow-same-origin"
                referrerpolicy="no-referrer"
                @load="onPreviewLoad(i)"
              />
              <span class="project-pill project-badge">{{ project.role }}</span>

              <span class="project-pill project-url">
                <v-icon
                  :icon="project.link && project.link !== '#' ? 'mdi-link-variant' : 'mdi-lock-outline'"
                  class="project-pill-icon"
                />
                <span class="project-host">{{ hostOf(project.link) || 'private project' }}</span>
                <v-icon icon="mdi-arrow-top-right" class="project-pill-icon project-pill-arrow" />
              </span>
            </div>

            <!--
              Deliberately a sibling of .project-media, not a child of it.
              The media box transforms on hover and press, which makes it a
              stacking context: anything inside it is trapped below the
              card-wide link overlay, so clicking info would open the project
              site instead of this panel. Out here the button sits above that
              overlay, and the panel escapes the media box's overflow clip.
            -->
            <div class="project-info-wrap" :class="{ 'is-open': openInfo === i }">
              <button
                type="button"
                class="project-pill project-info"
                :aria-label="`About ${project.title}`"
                :aria-expanded="openInfo === i"
                :aria-controls="`project-info-${i}`"
                @click="toggleInfo(i)"
              >
                <v-icon icon="mdi-information-outline" class="project-pill-icon" />
              </button>
              <div :id="`project-info-${i}`" class="project-pop" role="tooltip">
                <p class="project-pop-head">
                  <span class="project-pop-name">{{ project.headline || project.title }}</span>
                  <span v-if="project.year" class="project-pop-year">{{ project.year }}</span>
                </p>
                <ul v-if="project.details?.length" class="project-pop-list">
                  <li
                    v-for="(detail, d) in project.details"
                    :key="d"
                    class="project-pop-item"
                  >{{ detail }}</li>
                </ul>
                <p v-else class="project-pop-item">{{ project.description }}</p>
              </div>
            </div>

            <div class="project-body">
              <h3 class="project-title">
                <a
                  v-if="project.link && project.link !== '#'"
                  class="project-link"
                  :href="project.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`${project.title} (opens in a new tab)`"
                >{{ project.title }}</a>
                <template v-else>{{ project.title }}</template>
              </h3>

              <ul class="project-tools" aria-label="Built with" :data-i="i">
                <li v-for="tool in project.tools" :key="tool" class="project-tool">{{ tool }}</li>
                <!-- Shown only when some tools don't fit on the single row (see fitTools) -->
                <li class="project-more-wrap" :class="{ 'is-open': openMore === i }" hidden>
                  <button
                    type="button"
                    class="project-tool project-more"
                    :aria-label="`Show ${moreTools[i]?.length || 0} more tools`"
                    :aria-expanded="openMore === i"
                    :aria-controls="`project-more-${i}`"
                    @click="toggleMore(i)"
                  >+{{ moreTools[i]?.length || 0 }}</button>
                  <div :id="`project-more-${i}`" class="project-more-pop" role="tooltip">
                    <span v-for="t in moreTools[i]" :key="t" class="project-more-item">{{ t }}</span>
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <!-- ============ SKILLS ============ -->
      <section class="section page-shell" id="skills">
        <div class="section-head reveal">
          <span class="section-index">02</span>
          <div>
            <h2 class="section-title">Skills</h2>
            <p class="section-note">
              Grouped by what they're used for.
            </p>
          </div>
        </div>

        <SkillsExplorer />
      </section>

      <!-- ============ RESUME ============ -->
      <section class="section page-shell" id="resume">
        <div class="section-head reveal">
          <span class="section-index">03</span>
          <div>
            <h2 class="section-title">Résumé</h2>
            <p class="section-note">
              Experience, education, and the details a project card can't hold.
            </p>
          </div>
        </div>

        <div class="resume-card reveal">
          <div class="resume-main">
            <div class="resume-file-row">
              <span class="resume-file-icon">
                <v-icon>mdi-file-document-outline</v-icon>
              </span>
              <span class="resume-file-meta">PDF · Updated {{ resume.updated }}</span>
            </div>

            <h3 class="resume-heading">Everything in one page</h3>
            <p class="resume-copy">
              This is the public preview. The full version, with my contact
              details, is yours on request — tailored to the role if you'd like.
            </p>

            <ul class="resume-includes" aria-label="What's inside">
              <li v-for="label in resume.includes" :key="label">{{ label }}</li>
            </ul>

            <div class="resume-actions">
              <v-btn
                :href="resume.file"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-solid"
                elevation="0"
              >
                View résumé
                <v-icon class="btn-icon-trail">mdi-open-in-new</v-icon>
              </v-btn>
              <v-btn
                class="btn-ghost"
                elevation="0"
                @click="request.open.value = true"
              >
                Request full version
                <v-icon class="btn-icon-trail">mdi-email-fast-outline</v-icon>
              </v-btn>
            </div>
          </div>

          <aside class="resume-aside">
            <div class="resume-aside-title">At a glance</div>
            <div
              v-for="(item, i) in resume.highlights"
              :key="item.label"
              class="resume-highlight"
              :style="{ '--n': i }"
            >
              <span class="resume-highlight-icon">
                <v-icon>{{ item.icon }}</v-icon>
              </span>
              <div class="resume-highlight-body">
                <div class="resume-highlight-label">{{ item.label }}</div>
                <ul v-if="item.tags" class="resume-tags" aria-label="Core stack">
                  <li v-for="tag in item.tags" :key="tag" class="resume-tag">{{ tag }}</li>
                </ul>
                <div v-else class="resume-highlight-value">
                  <span v-if="item.status" class="resume-status-dot" aria-hidden="true"></span>
                  {{ item.value }}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <v-dialog v-model="request.open.value" max-width="440">
          <v-card class="contact-form-card request-dialog">
            <v-btn
              icon="mdi-close"
              variant="text"
              size="small"
              class="request-close"
              aria-label="Close"
              @click="request.open.value = false"
            />
            <h3 class="request-title">Request the full résumé</h3>
            <p class="request-copy">
              Leave your details and I'll email it over.
            </p>
            <v-form class="contact-form" @submit.prevent="request.submit">
              <div class="form-field">
                <label class="form-label" for="request-name">Name<span class="form-required" aria-hidden="true"> *</span></label>
                <v-text-field id="request-name" v-model="request.form.value.name" placeholder="Jane Doe" autocomplete="name" hide-details />
              </div>
              <div class="form-field">
                <label class="form-label" for="request-email">Email<span class="form-required" aria-hidden="true"> *</span></label>
                <v-text-field id="request-email" v-model="request.form.value.email" placeholder="jane@company.com" type="email" autocomplete="email" hide-details />
              </div>
              <div class="form-field">
                <label class="form-label" for="request-company">Company or role<span class="form-required" aria-hidden="true"> *</span></label>
                <v-text-field id="request-company" v-model="request.form.value.company" placeholder="Acme · Frontend Engineer" autocomplete="organization" hide-details />
              </div>
              <div class="form-field">
                <label class="form-label" for="request-note">Your request <span class="form-optional">(optional)</span></label>
                <v-textarea id="request-note" v-model="request.form.value.note" placeholder="e.g. the role you're hiring for, or anything you'd like included" rows="3" :maxlength="request.NOTE_MAX" hide-details />
                <div class="form-counter" aria-hidden="true">
                  {{ request.form.value.note.length }}/{{ request.NOTE_MAX }}
                </div>
              </div>
              <!-- Honeypot: invisible to people, bots fill it in -->
              <input
                v-model="request.form.value.website"
                type="text"
                name="website"
                class="hp-field"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
              />
              <v-btn
                :loading="request.sending.value"
                :disabled="!request.canSubmit.value"
                type="submit"
                class="btn-solid"
                elevation="0"
                block
              >
                Send request
              </v-btn>
            </v-form>
          </v-card>
        </v-dialog>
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
              Open to roles and freelance work. I usually reply within a day
              or two.
            </p>

          </div>

          <v-card class="contact-form-card reveal" :style="{ '--i': 1 }">
            <v-form class="contact-form" @submit.prevent="submitMessage">
              <div class="form-field">
                <label class="form-label" for="contact-subject">Subject<span class="form-required" aria-hidden="true"> *</span></label>
                <v-text-field id="contact-subject" v-model="contactForm.subject" placeholder="What's this about?" hide-details />
              </div>
              <div class="form-field">
                <label class="form-label" for="contact-name">Name<span class="form-required" aria-hidden="true"> *</span></label>
                <v-text-field id="contact-name" v-model="contactForm.name" placeholder="Jane Doe" autocomplete="name" hide-details />
              </div>
              <div class="form-field">
                <label class="form-label" for="contact-email">Email<span class="form-required" aria-hidden="true"> *</span></label>
                <v-text-field id="contact-email" v-model="contactForm.email" placeholder="jane@company.com" type="email" autocomplete="email" hide-details />
              </div>
              <div class="form-field">
                <label class="form-label" for="contact-message">Message<span class="form-required" aria-hidden="true"> *</span></label>
                <v-textarea id="contact-message" v-model="contactForm.message" placeholder="Tell me about the role or project" rows="5" hide-details />
              </div>

              <v-btn
                :loading="sending"
                :disabled="!canSubmitContact"
                type="submit"
                class="btn-solid"
                elevation="0"
                block
              >
                Send message
              </v-btn>
            </v-form>
          </v-card>

          <v-snackbar
            v-model="toastOpen"
            :timeout="6000"
            location="top end"
            transition="slide-x-reverse-transition"
            class="toast"
            :class="toastOk ? 'is-ok' : 'is-err'"
            :role="toastOk ? 'status' : 'alert'"
          >
            <span class="toast-badge">
              <v-icon class="toast-icon">
                {{ toastOk ? 'mdi-check' : 'mdi-alert-outline' }}
              </v-icon>
            </span>
            <div class="toast-body">
              <div class="toast-title">{{ toastOk ? 'Success' : 'Something went wrong' }}</div>
              <div class="toast-text">{{ toastText }}</div>
            </div>
            <template #actions>
              <v-btn
                icon="mdi-close"
                size="small"
                variant="text"
                aria-label="Dismiss"
                @click="toastOpen = false"
              />
            </template>
          </v-snackbar>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import SkillsExplorer from './SkillsExplorer.vue'
import { projects } from '@/data/projects.js'
import { resume } from '@/data/resume.js'
import { useContactForm } from '@/composables/useContactForm.js'
import { useResumeRequest } from '@/composables/useResumeRequest.js'

const {
  form: contactForm,
  sending,
  status: sendStatus,
  canSubmit: canSubmitContact,
  submit: submitMessage,
} = useContactForm()
const request = useResumeRequest()

// One toast shared by the contact form and the résumé request. The statuses
// are cleared when it closes so the same message can show again next time.
const toastOpen = computed({
  get: () => !!sendStatus.value || !!request.status.value,
  set: (open) => {
    if (!open) { sendStatus.value = null; request.status.value = null }
  },
})
const toastText = ref('')
const toastOk = ref(false)
watch([sendStatus, request.status], ([contact, resumeReq]) => {
  const result = resumeReq || contact
  if (!result) return // keep the old text while the toast fades out
  toastText.value = result.text
  toastOk.value = result.ok
})

const loading = ref(true)
let observer = null
let resetObserver = null
let heroObserver = null

/* ---------- Hero VM desktop ---------- */

// Windows open one by one: "profile", then the "focus.md" editor, then the
// "goals.md"; once all are open the editor's cursor starts blinking.
const DESKTOP_STEPS = 3
const revealed = ref(0)
const typingDone = ref(false)
let lineTimer = null

function runTerminal() {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // No animation when motion is reduced — show the finished desktop.
  if (reduced) {
    revealed.value = DESKTOP_STEPS
    typingDone.value = true
    return
  }

  const step = () => {
    if (revealed.value >= DESKTOP_STEPS) {
      typingDone.value = true
      return
    }
    revealed.value += 1
    lineTimer = setTimeout(step, revealed.value >= DESKTOP_STEPS ? 600 : 520)
  }

  lineTimer = setTimeout(step, 320)
}

// Taskbar clock — the visitor's local time, so it reads like a real machine.
const clock = ref('')
let clockTimer = null
const tick = () => {
  clock.value = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
onMounted(() => {
  tick()
  clockTimer = setInterval(tick, 15000)
})
onUnmounted(() => clearInterval(clockTimer))

onMounted(() => {
  const timer = setTimeout(async () => {
    loading.value = false
    await nextTick()
    setupReveal()
    setupToolFit()
    setupHeroReplay()
    setupPreviews()

    // Dev-only preview: open the site with ?toast=ok or ?toast=err to see the
    // toast without sending anything. Stripped from production builds.
    if (import.meta.env.DEV) {
      const preview = new URLSearchParams(window.location.search).get('toast')
      if (preview === 'ok') sendStatus.value = { ok: true, text: 'Message sent successfully!' }
      else if (preview === 'err') sendStatus.value = { ok: false, text: 'Failed to send message. Please try again later.' }
    }
  }, 900)

  onUnmounted(() => {
    clearTimeout(timer)
    clearTimeout(lineTimer)
    if (observer) observer.disconnect()
    if (resetObserver) resetObserver.disconnect()
    if (heroObserver) heroObserver.disconnect()
    if (previewObserver) previewObserver.disconnect()
    toolObservers.forEach((ro) => ro.disconnect())
    toolObservers = []
  })
})

// Project info popover: click/tap the info icon to show it, click again to
// hide. Also dismissed by clicking outside the panel or pressing Escape.
const openMore = ref(null)
const moreTools = ref({}) // project index -> names of the tools that didn't fit the row
const toggleMore = (i) => { openMore.value = openMore.value === i ? null : i }
const openInfo = ref(null)
const toggleInfo = (i) => { openInfo.value = openInfo.value === i ? null : i }
const onInfoPointer = (e) => {
  if (openInfo.value !== null && !e.target.closest?.('.project-info-wrap')) openInfo.value = null
  if (openMore.value !== null && !e.target.closest?.('.project-more-wrap')) openMore.value = null
}
const onInfoKey = (e) => {
  if (e.key === 'Escape') { openInfo.value = null; openMore.value = null }
}
onMounted(() => {
  document.addEventListener('pointerdown', onInfoPointer)
  document.addEventListener('keydown', onInfoKey)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', onInfoPointer)
  document.removeEventListener('keydown', onInfoKey)
})

// Hostname shown in each project's browser-style header.
const hostOf = (url) => {
  try { return new URL(url).host } catch { return '' }
}

/* ---------- Live project previews ---------- */

// Each card embeds its deployed site so the thumbnail reflects whatever is
// live right now, with the static image in projects.js as the fallback.
//
// Two separate sets, because mounting the frame and the frame actually
// rendering are different moments: `livePreviews` holds the cards that have
// scrolled into view (so the iframe exists), `loadedPreviews` holds the ones
// that fired `load` (so it's safe to fade the image out). A site that never
// responds stays in the first set and not the second, which leaves the
// fallback image showing instead of a blank rectangle.
const livePreviews = ref(new Set())
const loadedPreviews = ref(new Set())
let previewObserver = null

// Drives the wrapper's data-preview attribute, which the CSS uses to fade
// between the image and the frame.
const previewState = (i) => {
  if (loadedPreviews.value.has(i)) return 'live'
  if (livePreviews.value.has(i)) return 'loading'
  return 'static'
}

const onPreviewLoad = (i) => {
  // Reassigning rather than mutating: a Set's contents aren't reactive.
  loadedPreviews.value = new Set(loadedPreviews.value).add(i)
}

function setupPreviews() {
  // Data saver on, or a connection metered/slow enough that loading three
  // extra apps would be rude — keep the static images.
  const conn = navigator.connection
  if (conn?.saveData || /2g/.test(conn?.effectiveType || '')) return

  // Phones: each preview is a full desktop-width page (1440px) rendered and
  // then scaled down to ~350px, which is heavy on a phone's CPU, memory and
  // data plan for a thumbnail. Keep the static screenshots there.
  if (window.matchMedia && !window.matchMedia('(min-width: 601px)').matches) return

  const cards = Array.from(document.querySelectorAll('.project-media'))
  if (!cards.length) return

  if (!('IntersectionObserver' in window)) return // fallback images stand in

  previewObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const i = cards.indexOf(entry.target)
        if (i === -1) return
        livePreviews.value = new Set(livePreviews.value).add(i)
        // Previews are never torn down once loaded — reloading the site each
        // time the card scrolls past would hammer the host for no benefit.
        previewObserver.unobserve(entry.target)
      })
    },
    { rootMargin: '200px 0px' } // start loading just before the card appears
  )

  cards.forEach((el) => previewObserver.observe(el))
}

// Reveal state lives in a data attribute, not a class: Vuetify re-writes a
// v-card's whole class list when the theme changes, which would drop a
// manually added class and hide the card again.
/* ---------- Tool pills: one row, overflow goes behind "+N" ---------- */

let toolObservers = []

// Show as many pills as fit on a single row; the rest are hidden and listed
// in the "+N" popover. Measured from layout, so it follows card width.
function fitTools(ul) {
  const i = ul.dataset.i
  const pills = [...ul.querySelectorAll('li.project-tool')]
  const more = ul.querySelector('.project-more-wrap')
  if (!pills.length || !more) return

  more.hidden = true
  pills.forEach((p) => { p.hidden = false })

  const top = pills[0].offsetTop
  const wrapped = (el) => el.offsetTop > top + 2

  if (!pills.some(wrapped)) {
    if (moreTools.value[i]?.length) moreTools.value[i] = []
    return
  }

  more.hidden = false
  const shown = [...pills]
  // Drop pills from the end until the rest sit on row one with the "+N" beside them.
  while (shown.length > 1 && (wrapped(shown[shown.length - 1]) || wrapped(more))) {
    shown.pop().hidden = true
  }

  const names = pills.filter((p) => p.hidden).map((p) => p.textContent.trim())
  moreTools.value[i] = names
  if (openMore.value === Number(i) && !names.length) openMore.value = null
}

function setupToolFit() {
  if (!('ResizeObserver' in window)) {
    document.querySelectorAll('.project-tools').forEach(fitTools)
    return
  }
  document.querySelectorAll('.project-tools').forEach((ul) => {
    // Fires once on observe, then whenever the card width changes.
    const ro = new ResizeObserver(() => fitTools(ul))
    ro.observe(ul)
    toolObservers.push(ro)
  })
}

// Reveal plays every time a block scrolls into view, not just the first time:
// it is shown once it is a little way into the viewport, and re-armed only once
// it is completely off screen, so the reset is never visible.
function setupReveal() {
  const targets = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.setAttribute('data-revealed', ''))
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.setAttribute('data-revealed', '')
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  )

  resetObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) entry.target.removeAttribute('data-revealed')
    })
  })

  targets.forEach((el) => {
    observer.observe(el)
    resetObserver.observe(el)
  })
}

// The hero's VM desktop also replays each time the hero comes back into view.
function resetDesktop() {
  clearTimeout(lineTimer)
  revealed.value = 0
  typingDone.value = false
}

function setupHeroReplay() {
  const hero = document.getElementById('home')
  if (!hero || !('IntersectionObserver' in window)) {
    runTerminal()
    return
  }

  let playing = false
  heroObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.3) {
        if (playing) return
        playing = true
        runTerminal()
      } else if (entry.intersectionRatio === 0) {
        playing = false
        resetDesktop()
      }
    },
    { threshold: [0, 0.3] }
  )
  heroObserver.observe(hero)
}
</script>
