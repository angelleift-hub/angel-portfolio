import {
  createRouter,
  createWebHashHistory
} from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import BiobanksCaseStudy from '@/views/BiobanksCaseStudy.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/projects/up-biobanks',
    name: 'up-biobanks',
    component: BiobanksCaseStudy
  }
]

const router = createRouter({
  history: createWebHashHistory(
    import.meta.env.BASE_URL
  ),
  routes
})

export default router