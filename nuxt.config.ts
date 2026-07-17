// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-07-17',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Farhan Aditya — Case File #RPL2-014',
      meta: [
        { name: 'description', content: 'Portfolio dossier of Farhan Aditya, Software Engineering student — presented as an open case file.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Special+Elite&family=Staatliches&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap'
        }
      ]
    }
  }
})
