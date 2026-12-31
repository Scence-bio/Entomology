// Cloudflare Worker for entomo.online and www.entomo.online, the earlier address of the atlas.
// Every address leads to the same page of the present site. Browsers that kept an offline copy of the old site ask for
// /sw.js and do not follow a redirect there, so they get a script that removes the copy and opens the present site.

const SITE = "https://entomo.biio.dev";

const LEAVE = `
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) await caches.delete(name);
  const pages = await self.clients.matchAll({ type: "window" });
  await Promise.allSettled(pages.map((page) => {
    const { pathname, search, hash } = new URL(page.url);
    return page.navigate("${SITE}" + pathname + search + hash);
  }));
  await self.registration.unregister();
})()));
`;

export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    if (pathname === "/sw.js") {
      return new Response(LEAVE, {
        headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-store" },
      });
    }
    return new Response(null, {
      status: 301,
      headers: { Location: SITE + pathname + search, "Cache-Control": "max-age=3600" },
    });
  },
};
