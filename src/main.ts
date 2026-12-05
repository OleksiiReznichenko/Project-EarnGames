import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useDemoStore } from '@/stores/demo';
import { useNFTStore } from '@/stores/nft';
gsap.registerPlugin(ScrollTrigger);

import './assets/css/base.css'

const app = createApp(App)
const pinia = createPinia();

app.use(pinia)
app.use(router)

// SAVE THE DEMO STATE IN THE BROWSER AND RELEASE OUTDATED OFFERS,
// ALSO ON EVERY PAGE AND WHEN THE TAB IS SHOWN AGAIN, SO AN OFFER CAN EXPIRE WHILE THE DEMO IS OPEN
useDemoStore(pinia).startPersistence();
const nftStore = useNFTStore(pinia);
nftStore.releaseExpiredOffers();
router.afterEach(() => nftStore.releaseExpiredOffers());
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') nftStore.releaseExpiredOffers();
});

app.mount('#app')
