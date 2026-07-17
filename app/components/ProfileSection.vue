<script setup>
const facts = [
  { label: 'Alias', value: 'Farhan Aditya' },
  { label: 'Class', value: 'X RPL 2' },
  { label: 'Institution', value: 'SMK Plus Pelita Nusantara' },
  { label: 'Specialty', value: 'Front-End Development' },
  { label: 'Status', value: 'Open to opportunities' }
]

const skills = [
  'HTML', 'CSS', 'JavaScript', 'Vue.js', 'Nuxt',
  'Tailwind CSS', 'Git & GitHub', 'Figma', 'REST APIs'
]
</script>

<template>
  <section id="profile">
    <div class="container profile-grid">
      <div class="mugshot-wrap">
        <div class="board">
          <span>SMK PLUS PELITA NUSANTARA</span>
          <span>{{ new Date().getFullYear() }}</span>
        </div>
        <img
          class="mugshot"
          src="/images/mugshot.jpg"
          alt="Portrait of Farhan Aditya in school uniform, holding a name card that reads Farhan Aditya, class X RPL 2"
        />
        <div class="ruler" aria-hidden="true">
          <span v-for="n in 6" :key="n">{{ 150 + n * 5 }}</span>
        </div>
      </div>

      <div class="dossier">
        <p class="eyebrow">Subject Profile — File Opened {{ new Date().getFullYear() }}</p>
        <h1>Farhan Aditya</h1>
        <p class="role">Front-End Developer &amp; Software Engineering Student</p>

        <p class="statement">
          "Sejak SMK, saya tertarik membangun antarmuka web yang rapi dan
          fungsional. Setiap proyek adalah kasus baru untuk dipecahkan —
          dari rancangan hingga kode yang berjalan mulus." <br />
          <span class="statement-note">— Pernyataan subjek, direkam untuk berkas ini</span>
        </p>

        <dl class="facts">
          <div v-for="fact in facts" :key="fact.label" class="fact-row">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>

        <div class="skills">
          <p class="eyebrow">Known Modus Operandi</p>
          <ul>
            <li v-for="skill in skills" :key="skill" class="tag">{{ skill }}</li>
          </ul>
        </div>

        <span class="stamp">VERIFIED</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.profile-grid {
  display: grid;
  grid-template-columns: minmax(220px, 320px) 1fr;
  gap: 56px;
  align-items: start;
}

@media (max-width: 760px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
}

.mugshot-wrap {
  position: relative;
  background: var(--ink);
  padding: 14px 14px 46px;
  border-radius: 4px;
  box-shadow: 0 10px 24px rgba(0,0,0,0.35), 0 0 0 6px var(--paper);
  transform: rotate(-1.5deg);
}

.board {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-body);
  font-size: 0.6rem;
  letter-spacing: 0.06em;
  color: var(--manila);
  padding-bottom: 8px;
}

.mugshot {
  width: 100%;
  display: block;
  filter: contrast(1.05) saturate(0.92);
  border: 2px solid #000;
}

.ruler {
  position: absolute;
  bottom: 10px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  font-family: var(--font-body);
  font-size: 0.55rem;
  color: var(--manila);
  border-top: 2px solid var(--manila);
  padding-top: 4px;
}

.dossier {
  position: relative;
}

.dossier h1 {
  font-size: clamp(2.2rem, 5vw, 3.2rem);
  margin-top: 6px;
  color: var(--redacted);
}

.role {
  font-family: var(--font-body);
  color: var(--case-red);
  margin: 6px 0 22px;
  font-weight: 700;
}

.statement {
  font-family: var(--font-type);
  font-size: 1rem;
  line-height: 1.7;
  background: var(--paper);
  border: 1px solid var(--line);
  border-left: 4px solid var(--case-red);
  padding: 16px 18px;
  margin: 0 0 26px;
}

.statement-note {
  font-family: var(--font-body);
  font-size: 0.7rem;
  color: var(--ink-soft);
}

.facts {
  margin: 0 0 30px;
  display: grid;
  gap: 8px;
}

.fact-row {
  display: grid;
  grid-template-columns: 140px 1fr;
  border-bottom: 1px dotted var(--line);
  padding-bottom: 6px;
  font-family: var(--font-body);
  font-size: 0.88rem;
}

.fact-row dt {
  color: var(--ink-soft);
  text-transform: uppercase;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  align-self: center;
}

.fact-row dd {
  margin: 0;
  font-weight: 700;
}

.skills ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 10px 0 24px;
}

.tag {
  font-family: var(--font-body);
  font-size: 0.74rem;
  background: var(--tag-yellow);
  border: 1px solid var(--ink);
  border-radius: 3px;
  padding: 4px 10px;
  box-shadow: 2px 2px 0 var(--ink);
}
</style>
