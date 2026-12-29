import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import BooksPage, { metadata } from "./page";

const books = [
  ["installateure", "Deutsch für Installateure", "B0HX8XR6M4", "979-8155621218"],
  ["lager-und-logistik", "Deutsch für Lager und Logistik", "B0HX8ZY6SZ", "979-8155631590"],
  ["pflegekraefte", "Deutsch für Pflegekräfte", "B0HY3S3MD5", "979-8157779658"],
  ["reinigungskraefte", "Deutsch für Reinigungskräfte", "B0HY2TZ5L9", "979-8157801335"],
  ["elektriker", "Deutsch für Elektriker", "B0HBLTQ9SZ", "979-8188659202"],
] as const;

describe("books page", () => {
  it.each(books)("shows %s with its cover and Amazon link", (slug, title, asin, isbn) => {
    const html = renderToStaticMarkup(<BooksPage />);
    const link = html.match(
      new RegExp(`<a[^>]+href="https://www\\.amazon\\.de/dp/${asin}"[^>]*>`),
    )?.[0];

    expect(link).toContain(`aria-label="${title}: Taschenbuch bei Amazon`);
    expect(link).toContain(`data-track-book="${slug}-print"`);
    expect(link).toContain('rel="noopener noreferrer"');
    expect(html).toContain(`alt="Buchcover: ${title}"`);
    expect(html).toContain(`"isbn":"${isbn}"`);
    expect(existsSync(`public/books/deutsch-fuer-${slug}-cover.jpg`)).toBe(true);
  });

  it("offers the Kindle edition only for Elektriker", () => {
    const html = renderToStaticMarkup(<BooksPage />);

    expect(html.match(/<article/g)).toHaveLength(books.length);
    expect(html.match(/>Kindle-eBook</g)).toHaveLength(1);
    expect(html).toContain('href="https://www.amazon.de/dp/B0HBLRJB2S"');
  });

  it("publishes canonical metadata and is linked from the menu", () => {
    const html = renderToStaticMarkup(<BooksPage />);

    expect(metadata.alternates?.canonical).toBe("/books");
    expect(html).toContain('"@type":"ItemList"');
    expect(html).toContain('href="/books"');
  });
});
