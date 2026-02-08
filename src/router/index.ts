import { createRouter, createWebHistory, type RouteRecordRaw } from '@ionic/vue-router'

import MainLayout from '@/layouts/MainLayout.vue'
import PostsPage from '../views/PostsPage.vue'
import CameraPage from '../views/CameraPage.vue'
import LocationPage from '../views/LocationPage.vue'
import notes from '../views/notes.vue'
import product from '../views/product.vue'
import DetailPage from '../views/DetailPage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        redirect: '/posts' // หน้าแรก
      },
      {
        path: 'home',
        component: () => import('../views/core/HomePage.vue')
      },
      {
        path: 'product',
        component: () => import('../views/core/product.vue')
      },
      {
        path: 'contact',
        component: () => import('../views/core/contact.vue')
      },
 {
        path: 'notes',
        component: () => import('../views/core/notes.vue')
      },
      {
        path: 'Detailpage',
        component: () => import('../views/core/DetailPage.vue')
      },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
