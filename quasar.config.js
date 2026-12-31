// Quasar CLI (app-vite v2) configuration
import { defineConfig } from '#q-app/wrappers'

export default defineConfig(() => {
  return {
    // gbh е първи: облачният прогрес от Game Book Hub се връща, преди книгата да прочете localStorage
    boot: ['gbh', 'fonts', 'i18n'],
    css: ['app.scss'],
    extras: ['material-icons', 'material-icons-outlined'],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari15'],
        node: 'node20'
      },
      vueRouterMode: 'hash',
      // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
      viteVuePluginOptions: {
        template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
      },
      publicPath: './',
      // относителни пътища (./assets/…) – книгата работи и на собствения си адрес, и под gamebookhub.com/kunlun/
      extendViteConf (viteConf) {
        viteConf.base = './'
        // three.js in its own long-cached chunk, shared by the hero and the 3D map
        viteConf.build = viteConf.build || {}
        viteConf.build.chunkSizeWarningLimit = 1400 // three.js alone is ~560 KB (≈140 KB gzip)
        const ro = (viteConf.build.rollupOptions = viteConf.build.rollupOptions || {})
        const out = Array.isArray(ro.output) ? ro.output[0] : (ro.output = ro.output || {})
        out.manualChunks = (id) => (id.includes('/node_modules/three/') ? 'three' : undefined)
      },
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
