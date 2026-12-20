const routes = [
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "home",
        component: () => import("@/pages/IndexPage.vue"),
      },
      {
        path: "books",
        name: "books",
        component: () => import("@/pages/BooksPage.vue"),
      },
      {
        path: "books/:id",
        name: "book",
        component: () => import("@/pages/BookPage.vue"),
      },
      {
        path: "login",
        name: "login",
        component: () => import("@/pages/LoginPage.vue"),
      },
    ],
  },
  {
    path: "/:catchAll(.*)*",
    component: () => import("@/pages/ErrorNotFound.vue"),
  },
];

export default routes;
