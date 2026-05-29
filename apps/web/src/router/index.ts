import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth.store";

import MainLayout from "../layouts/MainLayout.vue";

import LandingPage from "../pages/LandingPage.vue";
import AuctionDetailsPage from "../pages/AuctionDetailsPage.vue";
import AdminCreateAuctionPage from "../pages/AdminCreateAuctionPage.vue";
import AdminDashboardPage from "../pages/AdminDashboardPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import RegisterPage from "../pages/RegisterPage.vue";

import AboutPage from "../pages/AboutPage.vue";
import HelpPage from "../pages/HelpPage.vue";
import RulesPage from "../pages/RulesPage.vue";
import ContactPage from "../pages/ContactPage.vue";
import SavedAuctionsPage from "../pages/SavedAuctionsPage.vue";
import NotFoundPage from "../pages/NotFoundPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: MainLayout,
      children: [
        { path: "", component: LandingPage },
        { path: "login", component: LoginPage },
        { path: "register", component: RegisterPage },
        { path: "auctions/:id", component: AuctionDetailsPage },

        { path: "about", component: AboutPage },
        { path: "help", component: HelpPage },
        { path: "rules", component: RulesPage },
        { path: "contact", component: ContactPage },
        { path: "saved", component: SavedAuctionsPage },

        {
          path: "admin",
          component: AdminDashboardPage,
          meta: { requiresAuth: true, requiresAdmin: true }
        },

        {
          path: "cart",
          component: () => import("../pages/CartPage.vue")
        },

        {
          path: "profile",
          component: () => import("../pages/ProfilePage.vue"),
          meta: { requiresAuth: true }
        },

        {
          path: "admin/auctions/new",
          component: AdminCreateAuctionPage,
          meta: { requiresAuth: true, requiresAdmin: true }
        }
      ]
    },
    { path: "/:pathMatch(.*)*", component: NotFoundPage }
  ]
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isAuthenticated) return "/login";
  if (to.meta.requiresAdmin && !auth.isAdmin) return "/";

  return true;
});

export default router;