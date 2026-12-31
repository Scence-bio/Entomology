import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { pages } from "./vite.pages.js";

export default defineConfig({
  plugins: [
    react({ include: /\.[jt]sx?$/ }),
    pages(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.svg",
        "og.jpg",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/maskable-192.png",
        "icons/maskable-512.png",
      ],
      manifest: {
        id: "/",
        name: "Atlas of Entomology — ئەتڵەسی مێرووناسی",
        short_name: "Entomo",
        description:
          "ئەپڵیکەیشنی فێرکاریی مێرووناسی: پێناسە، ئۆردەر، کلیل و کویز — کوردی، عەرەبی، ئینگلیزی.",
        theme_color: "#12180f",
        background_color: "#f3efe4",
        display: "standalone",
        display_override: ["standalone", "minimal-ui"],
        orientation: "any",
        start_url: "/?source=pwa",
        scope: "/",
        lang: "ku",
        dir: "rtl",
        categories: ["education", "books"],
        shortcuts: [
          {
            name: "Identification key",
            short_name: "Key",
            url: "/ch14",
            icons: [{ src: "icons/icon-192.png", sizes: "192x192" }],
          },
          {
            name: "Chapters",
            short_name: "Chapters",
            url: "/#chapters",
            icons: [{ src: "icons/icon-192.png", sizes: "192x192" }],
          },
        ],
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icons/maskable-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable",
          },
          {
            src: "icons/maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        mode: "production",
        navigateFallback: "/index.html",
        // Files such as sitemap.xml are no pages of the atlas.
        navigateFallbackDenylist: [/\.\w+$/],
        globPatterns: ["**/*.{js,css,html,ico,svg,png,jpg,jpeg,webp,woff2}"],
        // Previews of shared links are not needed offline.
        globIgnores: ["og/**"],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-stylesheets",
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|webp|svg|mp4)$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "ento-media",
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  base: "/",
  server: { port: 3017 },
  build: { outDir: "build" },
  test: {
    environment: "node",
    include: ["src/**/*.test.js"],
  },
});
