import { createRouter, createWebHistory } from 'vue-router'


const Personajes = () => import('../views/PersonajesViews.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/personajes' },
    { path: '/personajes', name: 'personajes', component: Personajes },
  ],
})

export default router
