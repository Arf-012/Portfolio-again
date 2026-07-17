<script setup>
const records = [
  {
    code: 'REC-01',
    title: 'Webinar AI: Coding AI untuk Masa Depan Edukasi Digital',
    issuer: 'PT Talenta Prestasi Indonesia (TAPRESNESIA) via SerDig.id',
    date: '23 Mei 2026',
    file: '/images/SerDig.id-Farhan Aditya-SMK PLUS PELITA NUSANTARA.pdf'
  },
  {
    code: 'REC-02',
    title: 'Webinar "Game Design: From Hobby to Hook — Hooked in Minutes, Engaged for Days"',
    issuer: 'CodeLamp Indonesia',
    date: '24 Agustus 2025',
    file: '/images/Farhan Aditya.pdf'
  },
  {
    code: 'REC-03',
    title: 'Webinar "From Vision to Version 1.0: Roadmapping Your Game Effectively"',
    issuer: 'CodeLamp Indonesia',
    date: '17 Agustus 2025',
    file: '/images/Farhan Aditya(1).pdf'
  },
  {
    code: 'REC-04',
    title: 'Google Cloud Roadshow x Build with AI — Bogor 2025',
    issuer: 'Google Developer Group Bogor',
    date: '2025',
    file: '/images/Google Cloud Roadshow x Build with AI Bogor 2025 Certificate _ FARHAN ADITYA.pdf'
  },
  {
    code: 'REC-05',
    title: 'Webinar "Introduction to Capture the Flag"',
    issuer: 'ID-Networkers',
    date: '02 Agustus 2025',
    file: '/images/Farhan Aditya Sertifikat Webinar Introduction to Capture the Flag.pdf'
  },
  {
    code: 'REC-06',
    title: 'Lomba Nasional Website UMKM — IT\'s Day 2025',
    issuer: 'Jakarta Global University',
    date: '05 Juli 2025',
    file: '/images/Farhan Aditya.jpg'
  },
  {
    code: 'REC-07',
    title: 'Google I/O Extended Bogor — "Explore The Future Tech"',
    issuer: 'Google Developer Group Bogor',
    date: '2025',
    file: '/images/FARHAN ADITYA _ Google I_O Extended Certificate.pdf'
  }
]
</script>

<template>
  <section id="certificates">
    <div class="container">
      <p class="eyebrow">Case Records</p>
      <h2>Certified Evidence</h2>
      <p class="lede">Dokumen dan sertifikasi resmi yang tercatat dalam berkas ini sebagai bukti partisipasi, pelatihan, dan pencapaian.</p>

      <ul class="records">
        <li v-for="rec in records" :key="rec.code" class="record">
          <span class="seal-mark" aria-hidden="true">✔</span>
          <div class="record-body">
            <span class="record-code">{{ rec.code }}</span>
            <h3>{{ rec.title }}</h3>
            <p class="issuer">{{ rec.issuer }} · {{ rec.date }}</p>
          </div>
          <div class="record-actions">
            <a
              v-if="rec.file"
              class="view-file"
              :href="encodeURI(rec.file)"
              target="_blank"
              rel="noopener"
            >Lihat →</a>
            <span class="stamp small">FILED</span>
          </div>
        </li>
      </ul>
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

.records {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 14px;
}

.record {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: 16px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-left: 4px solid var(--case-red);
  padding: 14px 18px;
}

.seal-mark {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--case-red);
  color: var(--case-red);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.record-code {
  font-family: var(--font-body);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: var(--ink-soft);
}

.record h3 {
  font-size: 1.02rem;
  margin: 2px 0 4px;
  line-height: 1.35;
}

.issuer {
  font-family: var(--font-body);
  font-size: 0.8rem;
  color: var(--ink-soft);
  margin: 0;
}

.record-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.view-file {
  font-family: var(--font-body);
  font-size: 0.76rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--case-red);
  border: 1px solid var(--case-red);
  border-radius: 3px;
  padding: 4px 10px;
  white-space: nowrap;
  transition: background 0.12s ease, color 0.12s ease;
}

.view-file:hover {
  background: var(--case-red);
  color: var(--paper);
}

.stamp.small {
  font-size: 0.7rem;
  padding: 2px 8px;
  transform: rotate(-3deg);
}

@media (max-width: 620px) {
  .record {
    grid-template-columns: 36px 1fr;
  }
  .record-actions {
    grid-column: 2;
    justify-self: start;
    margin-top: 6px;
  }
}
</style>