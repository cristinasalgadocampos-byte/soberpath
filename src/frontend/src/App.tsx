import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Layout } from "./components/Layout";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { LoginPage } from "./components/LoginPage";

// Lazy-load pages
const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
const HistoryPage = lazy(() =>
  import("./pages/HistoryPage").then((m) => ({ default: m.HistoryPage })),
);
const SettingsPage = lazy(() =>
  import("./pages/SettingsPage").then((m) => ({ default: m.SettingsPage })),
);

function AuthGuard() {
  const { loginStatus } = useInternetIdentity();

  if (loginStatus === "initializing" || loginStatus === "logging-in") {
    return <LoadingSpinner fullScreen message="Starting your journey…" />;
  }

  if (loginStatus !== "success") {
    return <LoginPage />;
  }

  return (
    <Layout>
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner message="Loading page…" />}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </Layout>
  );
}

// Router setup
const rootRoute = createRootRoute({ component: AuthGuard });

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: DashboardPage,
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/history/$id",
  component: HistoryPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsPage,
});

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  historyRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
