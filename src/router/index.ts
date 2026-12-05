import { createRouter, createWebHistory } from 'vue-router';
import { routes, scrollBehavior } from './routes';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior,
});

router.afterEach(to => {
  const title = to.meta.title as string | undefined;
  document.title = !title || title === 'Earn Games' ? 'Earn Games' : `${title} | Earn Games`;
});

export default router;
