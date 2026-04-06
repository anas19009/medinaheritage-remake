import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Medina Heritage',
      meta: [
        {
          name: 'description',
          content: 'Medina Heritage rooftop restaurant, exhibition and concept store in Marrakech.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ]
    }
  }
})
