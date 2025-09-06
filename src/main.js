import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { Button as TButton } from 'tdesign-vue-next';
import App from './App.vue'
import router from './router'
import 'tdesign-vue-next/es/style/index.css';
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { Swipe, SwipeItem } from 'vant';
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Swipe);
app.use(SwipeItem);
app.use(TButton);
app.mount('#app')
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
