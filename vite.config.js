import { VitePWA } from 'vite-plugin-pwa';

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'SkyLens',
        short_name: 'SkyLens',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#00aaff',
        icons: [
          { src: '/cloudy.png', sizes: '192x192', type: 'image/png' },
          { src: '/cloud.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
}
