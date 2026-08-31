import {
  createRouter,
  createWebHashHistory
} from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import BiobanksCaseStudy from '@/views/BiobanksCaseStudy.vue'
import TranslatorCaseStudy from '@/views/TranslatorCaseStudy.vue'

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
  },
  {
  path: '/projects/translator',
  name: 'translator',
  component: TranslatorCaseStudy
}
]

const router = createRouter({
  history: createWebHashHistory(
    import.meta.env.BASE_URL
  ),
  routes,

  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }

    return {
      top: 0
    }
  }
})

export default router