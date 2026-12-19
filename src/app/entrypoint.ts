import { plugin } from './lib/plugin'
import App from './ui/App.vue'
import './assets/style.css'

const app = createApp(App)
app.use(plugin)
app.mount('#app')
