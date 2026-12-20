import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { LanguageProvider, LOCALE_STORAGE_KEY } from "./i18n/LanguageContext";
import { currentRoute } from "./lib/route";

const route = currentRoute();

// The URL is authoritative; remove the retired German preference.
let stored: string | null = null;
try {
  stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
} catch {
  /* storage blocked */
}
if (stored === "de") {
  try {
    window.localStorage.removeItem(LOCALE_STORAGE_KEY);
  } catch {
    /* storage blocked */
  }
}
  const root = document.getElementById("root")!;
  const app = (
    <LanguageProvider initialLocale={route.locale} page={route.page}>
      <App page={route.page} />
    </LanguageProvider>
  );
  // The dev template contains only an app-html comment; hydrate only actual prerendered elements.
  if (root.childElementCount > 0) hydrateRoot(root, app);
  else createRoot(root).render(app);
