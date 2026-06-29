import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ShopView from '../views/ShopView.vue'
import CustomizerView from '../views/CustomizerView.vue'
import CartView from '../views/CartView.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/shop',
      name: 'shop',
      component: ShopView,
    },
    {
      path: '/custom',
      name: 'custom',
      component: CustomizerView,
    },
    {
      path: '/cart',
      name: 'cart',
      component: CartView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

// Redirect already-logged-in users away from login page
router.beforeEach((to) => {
  const hasToken = !!localStorage.getItem('cone_token')

  if (to.name === 'login' && hasToken) {
    return { name: 'home' }
  }
})

export default router
