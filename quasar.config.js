// Quasar CLI (app-vite v2) configuration
import { defineConfig } from '#q-app/wrappers'

export default defineConfig(() => {
  return {
    boot: ['fonts', 'i18n'],
    css: ['app.scss'],
    extras: ['material-icons', 'material-icons-outlined'],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari15'],
        node: 'node20'
      },
      vueRouterMode: 'hash',
      publicPath: './',
      chunkSizeWarningLimit: 1400
    },

    devServer: {
      open: true
    },

    framework: {
      config: {
        dark: false,
        brand: {
          primary: '#d9534f',
          secondary: '#7cc6b5',
          accent: '#b9a7e6',
          positive: '#6fbf8e',
          negative: '#e0607e',
          info: '#8fc3ea',
          warning: '#f3c969'
        }
      },
      iconSet: 'material-icons',
      lang: 'en-US',
      plugins: ['Notify', 'Dialog', 'LocalStorage', 'Dark']
    },

    animations: ['fadeIn', 'fadeOut', 'fadeInUp', 'zoomIn'],

    pwa: {},
    capacitor: { hideSplashscreen: true }
  }
})
