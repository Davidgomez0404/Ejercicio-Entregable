
<template>
  <header class="app-header">
    <nav class="nav">
      <RouterLink to="/personajes">Personajes</RouterLink>
    </nav>
  </header>


  <RouterView />
</template>

<script setup></script>

<style lang="sass" scoped>
.app-header
  padding: 16px
  border-bottom: 1px solid #eaeaea

.nav
  display: flex
  gap: 12px
</style>
