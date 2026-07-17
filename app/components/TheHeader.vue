<script setup>
const tabs = [
  { id: 'profile', label: '01 · Subject' },
  { id: 'projects', label: '02 · Evidence' },
  { id: 'certificates', label: '03 · Records' },
  { id: 'contact', label: '04 · Report' }
]
</script>

<template>
  <header class="case-header">
    <div class="container bar">
      <a href="#profile" class="brand">
        <span class="brand-stamp">FILE</span>
        <span class="brand-no">No. RPL2-014</span>
      </a>
      <nav class="tabs" aria-label="Section navigation">
        <a
          v-for="tab in tabs"
          :key="tab.id"
          :href="`#${tab.id}`"
          class="tab"
        >{{ tab.label }}</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.case-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--kraft);
  border-bottom: 3px solid var(--ink);
  box-shadow: 0 2px 0 rgba(0,0,0,0.15);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 12px;
  padding-bottom: 12px;
}

.brand {
  display: flex;
  align-items: baseline;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
  flex-shrink: 0;
}

.brand-stamp {
  font-family: var(--font-stamp);
  font-size: 1.3rem;
  letter-spacing: 0.06em;
  color: var(--redacted);
}

.brand-no {
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: var(--case-red);
  letter-spacing: 0.05em;
}

.tabs {
  display: flex;
  gap: 4px;
  overflow-x: auto;
}

.tab {
  font-family: var(--font-body);
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ink-soft);
  background: var(--manila);
  border: 2px solid var(--ink);
  border-bottom: none;
  padding: 8px 12px 6px;
  border-radius: 6px 6px 0 0;
  white-space: nowrap;
  transform: translateY(2px);
  transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease;
}

.tab:hover,
.tab:focus-visible {
  transform: translateY(0);
  background: var(--paper);
  color: var(--case-red);
}
</style>
