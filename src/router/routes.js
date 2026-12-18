const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/HomePage.vue') },
      { path: 'story', name: 'story', component: () => import('pages/StoryPage.vue') },
      { path: 'map', name: 'map', component: () => import('pages/MapPage.vue') },
      { path: 'dojo', name: 'dojo', component: () => import('pages/DojoPage.vue') },
      { path: 'dojo/:id', name: 'lesson', component: () => import('pages/LessonPage.vue'), props: true },
      { path: 'progress', name: 'progress', component: () => import('pages/ProgressPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', redirect: '/' }
]

export default routes
