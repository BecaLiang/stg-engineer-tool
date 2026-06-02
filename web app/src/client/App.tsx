import "./Main.css";
import "./i18n";
import { useMemo, useEffect, Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "./ui/sonner";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

/**
 * use this component to wrap all child components
 * this is useful for templates, themes, and context
 */
export default function App() {
  const location = useLocation();
  const isAdminDashboard = useMemo(() => {
    return location.pathname.startsWith("/admin");
  }, [location]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView();   
      }
    }
  }, [location]);

  return (
    <I18nextProvider i18n={i18n}>
      <Suspense fallback="Loading...">
        <div className="min-h-screen dark:text-white dark:bg-boxdark-2">
          {isAdminDashboard ? (
            <Outlet />
          ) : (
            <div className="mx-auto sm:px-6 lg:px-8">
              <Outlet />
            </div>
          )}
          <Toaster />
        </div>
      </Suspense>
    </I18nextProvider>
  );
}
