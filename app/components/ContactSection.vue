<script setup>
const channels = [
  { label: 'Email', value: 'farhan260908@gmail.com', href: 'mailto:farhan260908@gmail.com' },
  { label: 'GitHub', value: 'github.com/Arf-012', href: 'https://github.com/Arf-012' },
  { label: 'Phone / WhatsApp', value: '+62 838-9241-3621', href: 'https://wa.me/6283892413621' }
]

const name = ref('')
const email = ref('')
const message = ref('')

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(`New tip from ${name.value || 'a visitor'}`)
  const body = encodeURIComponent(
    `${message.value}\n\n— ${name.value}\n${email.value}`
  )
  return `mailto:farhan260908@gmail.com?subject=${subject}&body=${body}`
})
</script>

<template>
  <section id="contact">
    <div class="container">
      <p class="eyebrow">Tip Line</p>
      <h2>File a Report</h2>
      <p class="lede">Punya proyek, magang, atau kolaborasi yang ingin dibicarakan? Kirim laporan di bawah ini.</p>

      <div class="contact-grid">
        <form class="report-form" @submit.prevent>
          <label>
            <span class="field-label">Nama Pelapor</span>
            <input v-model="name" type="text" name="name" placeholder="Nama lengkap" required />
          </label>
          <label>
            <span class="field-label">Email</span>
            <input v-model="email" type="email" name="email" placeholder="nama@email.com" required />
          </label>
          <label>
            <span class="field-label">Isi Laporan</span>
            <textarea v-model="message" name="message" rows="5" placeholder="Ceritakan proyek atau pesan Anda..." required></textarea>
          </label>
          <a class="submit-link" :href="mailtoHref">Kirim Laporan →</a>
        </form>

        <ul class="channels">
          <li v-for="c in channels" :key="c.label">
            <span class="channel-label">{{ c.label }}</span>
            <a :href="c.href" target="_blank" rel="noopener">{{ c.value }}</a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
h2 {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin-top: 4px;
}

.lede {
  font-family: var(--font-body);
  max-width: 60ch;
  color: var(--ink-soft);
  margin: 14px 0 40px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 40px;
}

@media (max-width: 720px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

.report-form {
  background: var(--paper);
  border: 2px solid var(--ink);
  padding: 24px;
  display: grid;
  gap: 16px;
}

.field-label {
  display: block;
  font-family: var(--font-body);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: 6px;
}

input,
textarea {
  width: 100%;
  font-family: var(--font-body);
  font-size: 0.92rem;
  padding: 10px 12px;
  border: 1px solid var(--ink);
  background: #fffdf6;
  color: var(--ink);
  resize: vertical;
}

.submit-link {
  justify-self: start;
  font-family: var(--font-stamp);
  letter-spacing: 0.05em;
  color: #fffdf6;
  background: var(--case-red);
  padding: 10px 22px;
  text-decoration: none;
  border-radius: 3px;
  box-shadow: 3px 3px 0 var(--ink);
  transition: transform 0.12s ease;
}

.submit-link:hover {
  transform: translate(-2px, -2px);
}

.channels {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;
  align-content: start;
}

.channels li {
  border-bottom: 1px dotted var(--line);
  padding-bottom: 10px;
}

.channel-label {
  display: block;
  font-family: var(--font-body);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: 4px;
}

.channels a {
  font-family: var(--font-body);
  font-size: 0.94rem;
  text-decoration: none;
  color: var(--ink);
  font-weight: 700;
}

.channels a:hover {
  color: var(--case-red);
}
</style>
