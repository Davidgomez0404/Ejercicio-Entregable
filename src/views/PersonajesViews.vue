<template>
  <section class="contenedor">
    <header>
      <h1>Personajes de Rick & Morty</h1>
    </header>

    <div class="c">
      <PersonajeCard
        class="perso"
        v-for="p in personajes"
        :key="p.id"
        :nombre="p.nombre"
        :imagen="p.imagen"
        :id="p.id"
      />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { personajes } from '../data'
import PersonajeCard from '../components/PersonajeCard.vue'

const personajesLocal = ref(personajes)
</script>

<style lang="sass" scoped>
header
  background-color: orange
  h1
  display: flex
  align-items: center
  justify-content: center
  color: white


.c

  display: flex
  justify-content: space-evenly
  gap: 12px
  margin-top: 6rem
  color: orange
</style>
