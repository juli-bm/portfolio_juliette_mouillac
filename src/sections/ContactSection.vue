<script setup>
import { ref } from 'vue'
import CvDownloadLink from '@/components/CvDownloadLink.vue'
import PatchTitle from '@/components/PatchTitle.vue'
import { patchLetters } from '@/data/patchLetters'

defineProps({ textTitles: Boolean })

const contactEmail = 'mouillacjuliette@gmail.com'
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
const form = ref({ name: '', email: '', message: '' })
const pending = ref(false)
const status = ref({ text: '', error: false })

function clearFieldError(event) {
  event.target.setCustomValidity('')
}

async function handleSubmit(event) {
  if (pending.value) return

  const formElement = event.currentTarget
  const fields = {
    name: form.value.name.trim(),
    email: form.value.email.trim(),
    message: form.value.message.trim(),
  }

  for (const [name, value] of Object.entries(fields)) {
    if (!value) {
      const field = formElement.elements.namedItem(name)
      field.setCustomValidity('Ce champ doit contenir du texte.')
      field.reportValidity()
      return
    }
  }

  const subject = 'Contact via le portfolio'
  if (!endpoint) {
    const body = `${fields.message}\r\n\r\n${fields.name}\r\n${fields.email}`
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    status.value = {
      text: 'Envoyez le brouillon depuis votre messagerie. Votre texte reste disponible ici.',
      error: false,
    }
    return
  }

  pending.value = true
  status.value = { text: 'Envoi en cours…', error: false }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, subject }),
      signal: AbortSignal.timeout(12000),
    })

    if (!response.ok) throw new Error('Échec de l’envoi')

    form.value = { name: '', email: '', message: '' }
    status.value = { text: 'Votre message a bien été envoyé. Merci !', error: false }
  } catch {
    status.value = {
      text: 'L’envoi n’a pas pu être confirmé. Votre message est conservé ici. Vous pouvez réessayer ou m’écrire par e-mail.',
      error: true,
    }
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section id="contact" class="contact section-anchor" aria-labelledby="contact-title" tabindex="-1">
    <PatchTitle
      id="contact-title"
      class="contact__title"
      text="Contact"
      :images="patchLetters.contact"
      :text-only="textTitles"
      size="clamp(2rem, 7vw, 5rem)"
    />

    <div class="contact__content">
      <div class="contact__letter">
        <h3 id="contact-form-title">Écrivez-moi</h3>

        <form id="contact-form" aria-labelledby="contact-form-title" tabindex="-1" @submit.prevent="handleSubmit">
          <div class="contact__fields">
            <label>
              <span>Nom complet</span>
              <input
                v-model="form.name"
                name="name"
                autocomplete="name"
                maxlength="100"
                required
                :readonly="pending"
                @input="clearFieldError"
              />
            </label>
            <label>
              <span>Adresse e-mail</span>
              <input
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                maxlength="254"
                required
                :readonly="pending"
                @input="clearFieldError"
              />
            </label>
            <label class="contact__message">
              <span>Message</span>
              <textarea
                v-model="form.message"
                name="message"
                rows="5"
                maxlength="2000"
                required
                :readonly="pending"
                @input="clearFieldError"
              ></textarea>
            </label>
          </div>

          <p v-if="!endpoint" id="contact-mail-help" class="contact__hint">
            Votre brouillon s’ouvrira dans votre application de messagerie.
          </p>
          <button
            class="pill-button pill-button--principal contact__submit"
            type="submit"
            :disabled="pending"
            :aria-describedby="endpoint ? undefined : 'contact-mail-help'"
          >
            <span>{{ endpoint ? 'Envoyer le message' : 'Ouvrir dans ma messagerie' }}</span>
            <span aria-hidden="true">↗</span>
          </button>
          <p class="contact__status" :class="{ 'contact__status--error': status.error }" role="status">
            {{ status.text }}
          </p>
        </form>
      </div>

      <section class="contact__note" aria-labelledby="contact-note-title">
        <h3 id="contact-note-title">Disponibilités</h3>
        <dl>
          <div>
            <dt>Quand</dt>
            <dd>Dès septembre 2026</dd>
          </div>
          <div>
            <dt>Où</dt>
            <dd>Basée à Bordeaux, ouverte à des postes partout en France.</dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd><a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a></dd>
          </div>
        </dl>
        <CvDownloadLink class="contact__download" />
      </section>
    </div>
  </section>
</template>

<style scoped>
.contact {
  --ink: #263c4a;
  --paper: #fffcf6;
  --note: #f7efc4;
  --note-ink: var(--ink);
  --field: #fff;
  --card-border: #d5c6b6;
  --card-trim: #f7c1ba;
  --note-border: #bfb48b;
  --ruling: #988a6433;
  --note-tape: repeating-linear-gradient(45deg, #edb7af 0 5px, #f8d2c9 5px 10px);
  --mail-button: #a76449;
  --line: #817772;
  --accent: #e67041;
  max-width: 70rem;
  margin-inline: auto;
  padding: clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 3rem);
  color: var(--ink);
  overflow-wrap: anywhere;
}

html[data-theme='dark'] .contact {
  --ink: #fff4e6;
  --paper: #594b5b;
  --field: #4b3e50;
  --line: #cbb8c9;
  --card-border: #99859a;
  --card-trim: #cdb3ce;
  --note: #e7dcc8;
  --note-ink: #483747;
  --note-border: #b29a85;
  --ruling: #7c647b32;
  --note-tape: repeating-linear-gradient(45deg, #bea7c2 0 5px, #d6c3d8 5px 10px);
  --accent: #ffcabf;
}

html[data-theme='dark'] .contact__note {
  --color-focus: #644569;
}

.contact__title {
  margin-bottom: clamp(2rem, 5vw, 4rem);
}

.contact__content {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
  gap: clamp(1.75rem, 5vw, 3.75rem);
  align-items: stretch;
}

.contact__letter,
.contact__note {
  position: relative;
  min-inline-size: 0;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  border-radius: 0.4rem;
  box-shadow: 0 0.8rem 1.8rem #263c4a1f, 0 0.15rem 0.3rem #263c4a1a;
}

.contact__letter {
  background: var(--paper);
  color: var(--ink);
  border: 1px solid var(--card-border);
  border-block-start: 0.55rem solid var(--card-trim);
}

.contact__letter h3,
.contact__note h3 {
  font-size: var(--font-size-card-title);
  line-height: 1.2;
  margin-bottom: 1.4rem;
}

#contact-form {
  scroll-margin-block-start: 4rem;
}

.contact__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.contact__fields label {
  display: grid;
  gap: 0.35rem;
  min-width: 0;
}

.contact__fields label span {
  color: var(--ink);
  font-weight: 700;
}

.contact__note dt {
  font-weight: 700;
}

.contact__message {
  grid-column: 1 / -1;
}

.contact__fields input,
.contact__fields textarea {
  inline-size: 100%;
  min-inline-size: 0;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: 0.4rem;
  background: var(--field);
  color: var(--ink);
  font: inherit;
  cursor: text;
}

.contact__fields textarea {
  min-block-size: 8rem;
  resize: vertical;
}

.contact__hint {
  margin-top: 1rem;
  font-size: var(--font-size-small);
}

.contact__submit {
  align-items: center;
  gap: 0.6em;
  min-height: 2.75rem;
  max-inline-size: 100%;
  margin-top: 1rem;
  background: var(--mail-button);
  color: #fff;
  text-align: left;
}

.contact__submit:disabled {
  cursor: progress;
  transform: none;
}

.contact__status:not(:empty) {
  margin-top: 1rem;
}

.contact__status--error {
  color: var(--accent);
}

.contact__note {
  background: repeating-linear-gradient(
    to bottom,
    transparent 0 calc(1.6rem - 1px),
    var(--ruling) calc(1.6rem - 1px) 1.6rem
  ) var(--note);
  border: 1px solid var(--note-border);
  color: var(--note-ink);
}

.contact__note::before {
  content: '';
  position: absolute;
  top: -0.75rem;
  left: calc(50% - 2.75rem);
  width: 5.5rem;
  height: 1.45rem;
  background: var(--note-tape);
  transform: rotate(-6deg);
  pointer-events: none;
}

.contact__note dl {
  margin: 0;
}

.contact__note dl > div {
  padding-block: 0.75rem;
}

.contact__note dd {
  margin: 0.15rem 0 0;
  overflow-wrap: anywhere;
}

.contact__note dd a {
  color: inherit;
  text-underline-offset: 0.2em;
}

.contact__download {
  margin-top: 0.85rem;
}

@media (max-width: 52rem) {
  .contact__content {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 36rem) {
  .contact__fields {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
