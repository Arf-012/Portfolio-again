<script setup>
const evidence = [
  {
    exhibit: 'A',
    title: 'Company Profile Website',
    summary: 'Aplikasi web untuk menampilkan profil perusahaan Digitalforte dan layanan yang ditawarkan.',
    tags: ['Next', 'Tailwind CSS', 'TypeScript'],
    link: 'https://github.com/Arf-012/FrontEnd_DigitalForte'
  },
  {
    exhibit: 'B',
    title: 'E-Commerce Store',
    summary: 'Toko daring sederhana untuk proyek kelas: katalog produk, keranjang belanja, dan checkout dengan validasi form.',
    tags: ['Laravel', 'Tailwind CSS', 'REST API'],
    link: 'https://github.com/Arf-012/Laravel'
  },
  {
    exhibit: 'C',
    title: 'Scichart Demo',
    summary: 'Aplikasi grafik interaktif mirip TradingView untuk menampilkan data saham secara real-time.',
    tags: ['React', 'Vite', 'TypeScript'],
    link: 'https://github.com/Arf-012/scichart-demo'
  }
]
</script>

<template>
  <section id="projects">
    <div class="container">
      <p class="eyebrow">Exhibit Log</p>
      <h2>Evidence Locker</h2>
      <p class="lede">Proyek-proyek yang dikumpulkan sebagai bukti kemampuan — setiap item diberi nomor bukti dan dicatat detailnya.</p>

      <div class="grid">
        <article v-for="item in evidence" :key="item.exhibit" class="bag">
          <div class="bag-header">
            <span class="exhibit-no">EXHIBIT {{ item.exhibit }}</span>
            <span class="seal">SEALED</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p class="desc">{{ item.summary }}</p>
          <ul class="tags">
            <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
          </ul>
          <a :href="item.link" class="view-link">View case details →</a>
        </article>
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 22px;
}

.bag {
  background: var(--paper);
  border: 2px solid var(--ink);
  border-radius: 3px;
  padding: 18px 18px 20px;
  position: relative;
  box-shadow: 5px 5px 0 var(--kraft);
}

.bag-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.exhibit-no {
  font-family: var(--font-body);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  background: var(--ink);
  color: var(--manila);
  padding: 3px 8px;
  border-radius: 2px;
}

.seal {
  font-family: var(--font-stamp);
  font-size: 0.8rem;
  color: var(--case-red);
  border: 2px solid var(--case-red);
  padding: 1px 8px;
  border-radius: 3px;
  transform: rotate(4deg);
}

.bag h3 {
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.desc {
  font-family: var(--font-body);
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--ink-soft);
  min-height: 4.8em;
}

.tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0;
  margin: 12px 0 16px;
}

.tags li {
  font-family: var(--font-body);
  font-size: 0.68rem;
  border: 1px solid var(--line);
  padding: 3px 8px;
  border-radius: 2px;
  color: var(--ink-soft);
}

.view-link {
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--case-red);
}

.view-link:hover {
  text-decoration: underline;
}
</style>
