import '@fontsource-variable/dm-sans'
import {createApp, nextTick} from 'vue'
import {createRouter, createWebHistory, START_LOCATION, RouterOptions, RouterHistory} from "vue-router";
import './style.css'
import App from './App.vue'

declare module 'vue-router' {
    interface RouteMeta {
        title?: string
    }
}

const siteName = 'kyle grieder'

// Real paths (kyleg.net/projects). Firebase Hosting rewrites every URL to index.html, so a direct
// visit or a refresh on any path loads the app and the router picks the page.
const history: RouterHistory = createWebHistory()
const routerOptions: RouterOptions = {
    history,
    // New pages open at the top; back/forward restores the earlier position.
    scrollBehavior(_to, _from, savedPosition) {
        return savedPosition ?? { top: 0 }
    },
    routes: [
        {
            path: '/',
            alias: '/home',
            name: 'Home',
            meta: { title: `${siteName} · Engineering Manager` },
            component: () => import('./views/Home.vue')
        },
        {
            path: '/projects',
            name: 'Projects',
            meta: { title: `Projects · ${siteName}` },
            component: () => import('./views/Projects.vue')
        },
        {
            path: '/case-studies',
            name: 'CaseStudies',
            meta: { title: `Case Studies · ${siteName}` },
            component: () => import('./views/CaseStudies.vue')
        },
        {
            path: '/leadership',
            name: 'Leadership',
            meta: { title: `Leadership · ${siteName}` },
            component: () => import('./views/Leadership.vue')
        },
        {
            path: '/:pathMatch(.*)*',
            name: '404',
            meta: { title: `Page not found · ${siteName}` },
            component: () => import('./views/404.vue')
        }
    ]
}
const router = createRouter(routerOptions)

// The site used hash URLs before (kyleg.net/#/projects). Send those old links to the matching real
// path, whether they open in a new tab or in a tab that is already on the site.
router.beforeEach((to) => {
    if (to.path === '/' && to.hash.startsWith('#/') && !to.hash.startsWith('#//')) {
        const target = router.resolve(to.hash.slice(1))
        return { path: target.path, query: target.query, hash: target.hash, replace: true }
    }
})

router.afterEach((to, from) => {
    document.title = to.meta.title ?? siteName
    // After moving between pages, put focus on the page content so keyboard and screen reader users
    // start there. Skip the first load, so the skip link stays the first Tab stop.
    if (from !== START_LOCATION) {
        nextTick(() => document.getElementById('main')?.focus({ preventScroll: true }))
    }
})
const app = createApp(App)
app.use(router)

app.mount('#app')
