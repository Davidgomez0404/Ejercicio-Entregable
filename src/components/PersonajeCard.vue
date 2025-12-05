
<template>
  <article class="card">
    <img :src="imagen" :alt="nombre" class="card__img" />
    <h3 class="card__title">{{ nombre }}</h3>
    <p>{{ id }}</p>
    
  </article>
</template>

<script setup>
defineProps({
  nombre: {String},
  imagen: {String},
  id: {Number}
})
</script>

<style lang="sass" scoped>
.card
  background: #fff
  border: 1px solid #eaeaea
  border-radius: 12px
  padding: 12px
  text-align: center
  box-shadow: 0 1px 2px rgba(0,0,0,.06)

  img.card__img
    width: 100%
    border-radius: 8px
</style>
