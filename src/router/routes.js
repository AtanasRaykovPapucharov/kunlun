const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/HomePage.vue') },
      { path: 'story', name: 'story', component: () => import('pages/StoryPage.vue'), meta: { content: true } },
      { path: 'map', name: 'map', component: () => import('pages/MapPage.vue'), meta: { content: true } },
      { path: 'dojo', name: 'dojo', component: () => import('pages/DojoPage.vue'), meta: { content: true } },
      { path: 'dojo/:id', name: 'lesson', component: () => import('pages/LessonPage.vue'), meta: { content: true }, props: true },
      { path: 'progress', name: 'progress', component: () => import('pages/ProgressPage.vue'), meta: { content: true } }
    ]
  },
  { path: '/:catchAll(.*)*', redirect: '/' }
]

export default routes
