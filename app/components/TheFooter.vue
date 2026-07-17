<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="case-footer">
    <div class="container foot-inner">
      <span class="stamp">CASE OPEN</span>
      <p class="foot-text">
        Berkas ini akan terus diperbarui seiring bertambahnya pengalaman.
        © {{ year }} Farhan Aditya all rights reserved.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.case-footer {
  background: var(--ink);
  color: var(--manila);
  padding: 40px 0;
}

.foot-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.foot-text {
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: var(--manila-dark);
  margin: 0;
  max-width: 60ch;
}

.stamp {
  color: var(--tag-yellow);
  border-color: var(--tag-yellow);
}
</style>
