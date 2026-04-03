import { createApp } from 'vue'
import axios from 'axios'
import App from '@/App.vue'
import { registerPlugins } from '@core/utils/plugins'

// Styles
import '@core-scss/template/index.scss'
import '@layouts/styles/index.scss'
import '@styles/styles.scss'

// Create vue app
const app = createApp(App)

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || '/'
axios.defaults.withCredentials = true
axios.defaults.headers.common.Accept = 'application/json'
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'


// Register plugins
registerPlugins(app)

// Mount vue app
app.mount('#app')
