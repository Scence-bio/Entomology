import { startTransition, useEffect, useRef, useState } from "react";
import { describe, head, pageOf, presentAddress } from "./pages";

const pageHere = () => pageOf(window.location.pathname);

/** Replaces an address of the earlier kind, such as /#/ch5, with the present one. */
export function correctAddress() {
  const { pathname, search, hash } = window.location;
  const address = presentAddress(window.location);
  if (address !== pathname + search + hash) window.history.replaceState(null, "", address);
}

/** Chapters are loaded when they are opened, so a section may appear a little later. */
function scrollToSection(id, behavior) {
  let timer;
  let tries = 0;
  const look = () => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior, block: "start" });
    else if (tries++ < 60) timer = setTimeout(look, 50);
  };
  look();
  return () => clearTimeout(timer);
}

function withTransition(update) {
  if (typeof document.startViewTransition === "function") {
    document.startViewTransition(() => {
      startTransition(update);
    });
    return;
  }
  startTransition(update);
}

/** The page of the present address. Links inside the site change it without loading the site again. */
export function usePage() {
  const [page, setPage] = useState(pageHere);
  const isFirst = useRef(true);

  useEffect(() => {
    const show = () => {
      const next = pageHere();
      withTransition(() => setPage(next));
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href);
      const next = pageOf(url.pathname);
      if (url.origin !== window.location.origin || next === "notfound") return;
      e.preventDefault();
      const address = url.pathname + url.search + url.hash;
      if (next !== pageHere()) {
        window.history.pushState(null, "", address);
        show();
        return;
      }
      window.history.replaceState(null, "", address);
      if (url.hash) scrollToSection(decodeURIComponent(url.hash.slice(1)), "smooth");
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const onHashChange = () => {
      if (!window.location.hash.startsWith("#/")) return;
      correctAddress();
      show();
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", show);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", show);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    const section = decodeURIComponent(window.location.hash.slice(1));
    const wasFirst = isFirst.current;
    isFirst.current = false;
    if (section) return scrollToSection(section, "auto");
    if (!wasFirst) window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [page]);

  return page;
}

/** Title, summary and canonical address follow the page and the language. Phones share the canonical address. */
export function useHead(page, lang) {
  useEffect(() => {
    if (document.title === describe(page, lang).title) return;
    document.head.querySelectorAll("[data-page]").forEach((tag) => tag.remove());
    document.head.insertAdjacentHTML("beforeend", head(page, lang));
  }, [page, lang]);
}
