import { existsSync } from "node:fs";
import { describe as group, expect, it } from "vitest";
import { CHAPTERS } from "./catalog";
import { PAGES, describe, head, pageOf, presentAddress } from "./pages";

const from = (address) => presentAddress(new URL(address, "https://entomo.biio.dev"));

group("addresses", () => {
  it("every chapter has its own", () => {
    expect(PAGES).toHaveLength(CHAPTERS.length + 2);
    expect(pageOf("/ch5")).toBe("ch5");
    expect(pageOf("/ledger")).toBe("ledger");
    expect(pageOf("/")).toBe("home");
    expect(pageOf("/ch99")).toBe("notfound");
    expect(pageOf("/ch5/more")).toBe("notfound");
    expect(pageOf("/%E0%A4%A")).toBe("notfound");
  });

  it("links with # lead to the present addresses", () => {
    for (const { id } of CHAPTERS) expect(from(`/#/${id}`)).toBe(`/${id}`);
    expect(from("/#/ledger")).toBe("/ledger");
    expect(from("/#/")).toBe("/");
    expect(from("/#/home")).toBe("/");
    expect(from("/#/#path")).toBe("/#path");
    expect(from("/#/%23path")).toBe("/#path");
    expect(from("/?source=pwa#/ch14")).toBe("/ch14?source=pwa");
    expect(from("/?source=pwa#/#chapters")).toBe("/?source=pwa#chapters");
    expect(from("/ch5#/ch6")).toBe("/ch6");
    expect(from("/#/ch5/anything")).toBe("/ch5");
  });

  it("present addresses stay, other spellings are corrected", () => {
    expect(from("/ch2#history")).toBe("/ch2#history");
    expect(from("/ch5/")).toBe("/ch5");
    expect(from("/ch5.html?x=1")).toBe("/ch5?x=1");
    expect(from("/index.html")).toBe("/");
    expect(from("/unknown/page")).toBe("/unknown/page");
  });

  it("an unknown link never leaves the site", () => {
    expect(from("/#//example.com")).toBe("/");
    expect(from("/#/\\\\example.com")).toBe("/%5C%5Cexample.com");
    expect(from("/#/ch99")).toBe("/ch99");
  });
});

group("search engines and shared links", () => {
  it.each(["ku", "ar", "en"])("every page has its own title and summary (%s)", (lang) => {
    const texts = PAGES.map((page) => describe(page, lang));
    expect(new Set(texts.map((text) => text.title)).size).toBe(PAGES.length);
    expect(new Set(texts.map((text) => text.description)).size).toBe(PAGES.length);
    for (const { title, description } of texts) expect(`${title} ${description}`).not.toMatch(/undefined|null/);
  });

  it("every page has a preview picture and valid data", () => {
    for (const page of PAGES) {
      const { photo, preview } = describe(page);
      expect(existsSync(`public${photo}`), photo).toBe(true);
      expect(existsSync(`public${preview}`), preview).toBe(true);
      const data = JSON.parse(head(page).match(/<script[^>]*>(.*)<\/script>/)[1]);
      expect(data["@context"]).toBe("https://schema.org");
    }
  });
});
