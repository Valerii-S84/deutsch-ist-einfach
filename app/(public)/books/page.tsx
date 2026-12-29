import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { trackAttributes } from "@/lib/umami";

import { PublicLegalFooter } from "../_components/public-legal-footer";
import { PublicSiteHeader } from "../_components/public-site-header";
import { PUBLIC_BOOK_AMAZON_URL, PUBLIC_SITE_NAME, getSiteUrl } from "@/lib/public-site-config";

const EBOOK_URL = "https://www.amazon.de/dp/B0HBLRJB2S";

type Book = {
  slug: string;
  title: string;
  description: string;
  isbn: string;
  printUrl: string;
  ebookUrl?: string;
};

const books: Book[] = [
  {
    slug: "installateure",
    title: "Deutsch für Installateure",
    description: "Rohre, Bad, Heizung, Werkzeug und Kundendienst. Niveau A1\u2060–\u2060B1.",
    isbn: "979-8155621218",
    printUrl: "https://www.amazon.de/dp/B0HX8XR6M4",
  },
  {
    slug: "lager-und-logistik",
    title: "Deutsch für Lager und Logistik",
    description: "Transport, Regale, Verpackung, Versand und Warenannahme. Niveau A1\u2060–\u2060B1.",
    isbn: "979-8155631590",
    printUrl: "https://www.amazon.de/dp/B0HX8ZY6SZ",
  },
  {
    slug: "pflegekraefte",
    title: "Deutsch für Pflegekräfte",
    description: "Körperpflege, Essen, Bewegung, Medikamente und Dokumentation. Niveau A2\u2060–\u2060B1.",
    isbn: "979-8157779658",
    printUrl: "https://www.amazon.de/dp/B0HY3S3MD5",
  },
  {
    slug: "reinigungskraefte",
    title: "Deutsch für Reinigungskräfte",
    description: "Maschinen, Reinigungsmittel, Böden, Glas und Hotel. Niveau A2\u2060–\u2060B1.",
    isbn: "979-8157801335",
    printUrl: "https://www.amazon.de/dp/B0HY2TZ5L9",
  },
  {
    slug: "elektriker",
    title: "Deutsch für Elektriker",
    description: "Werkzeug, Messgeräte, Leitungen, Schalter und Sicherungen. Niveau A1\u2060–\u2060B1.",
    isbn: "979-8188659202",
    printUrl: PUBLIC_BOOK_AMAZON_URL,
    ebookUrl: EBOOK_URL,
  },
];

const PAGE_DESCRIPTION =
  "Visuelle Wörterbücher von Valerii Serputko für den Beruf: je 100 wichtige Nomen mit Bildern, Artikeln und Beispielsätzen.";

export const metadata: Metadata = {
  title: "Bücher",
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/books",
  },
  openGraph: {
    title: `Bücher | ${PUBLIC_SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    url: "/books",
  },
};

function buildBooksStructuredData() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Bücher",
    url: `${siteUrl}/books`,
    inLanguage: "de",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: books.map((book, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Book",
          name: book.title,
          description: book.description,
          image: `${siteUrl}/books/deutsch-fuer-${book.slug}-cover.jpg`,
          inLanguage: "de",
          author: {
            "@type": "Person",
            name: "Valerii Serputko",
          },
          workExample: [
            {
              "@type": "Book",
              bookFormat: "https://schema.org/Paperback",
              isbn: book.isbn,
              url: book.printUrl,
            },
            ...(book.ebookUrl
              ? [
                  {
                    "@type": "Book",
                    bookFormat: "https://schema.org/EBook",
                    url: book.ebookUrl,
                  },
                ]
              : []),
          ],
        },
      })),
    },
  };
}

const bookBenefits = [
  "100 wichtige Nomen aus dem Berufsalltag",
  "Artikel, Pluralform und fünf Beispielsätze zu jedem Wort",
  "Bilder zum leichteren Verstehen und Merken",
  "Mehrsprachige Übersetzungshilfe für selbstständiges Lernen",
] as const;

const BUTTON_CLASS =
  "inline-flex min-h-11 items-center justify-center rounded-full px-2 py-2.5 sm:px-5 text-center text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

export default function BooksPage() {
  return (
    <>
      <PublicSiteHeader sectionLinkPrefix="/" />
      <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,209,102,0.13),transparent_28%),linear-gradient(180deg,#020617_0%,#07111f_42%,#0b1220_100%)] text-slate-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="rounded-sm transition hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Startseite
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                ›
              </li>
              <li aria-current="page" className="font-medium text-slate-200">
                Bücher
              </li>
            </ol>
          </nav>

          <section className="py-10 sm:py-14">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
              Reihe „Deutsch im Beruf“
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Deutsch für deinen Beruf
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Visuelle Wörterbücher von Valerii Serputko. Lerne die Wörter, die du bei der Arbeit
              wirklich brauchst.
            </p>
            <ul className="mt-7 grid gap-3 text-sm leading-6 text-slate-200 sm:grid-cols-2">
              {bookBenefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#4DE2C6]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="books-heading" className="pb-6 sm:pb-8">
            <h2 id="books-heading" className="text-2xl font-semibold text-white sm:text-4xl">
              Wähle dein Buch
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Die Links führen zu Amazon. Dort siehst du den aktuellen Preis.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {books.map((book) => (
                <article
                  key={book.slug}
                  className="flex min-w-0 gap-4 rounded-[28px] border border-white/10 bg-white/[0.06] p-4 shadow-[0_24px_70px_rgba(2,6,23,0.3)] sm:flex-col sm:p-6"
                >
                  <Image
                    src={`/books/deutsch-fuer-${book.slug}-cover.jpg`}
                    alt={`Buchcover: ${book.title}`}
                    width={640}
                    height={1024}
                    sizes="(min-width: 640px) 220px, 112px"
                    className="h-auto w-28 shrink-0 self-start rounded-md shadow-[0_16px_40px_rgba(0,0,0,0.45)] sm:w-[220px] sm:self-center"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="break-words text-xl font-semibold leading-tight text-white sm:text-2xl">
                      {book.title}
                    </h3>
                    <p className="mt-2 mb-4 text-sm leading-6 text-slate-300">{book.description}</p>
                    <div className="mt-auto flex flex-col gap-2">
                      <a
                        href={book.printUrl}
                        {...trackAttributes("amazon-click", { book: `${book.slug}-print` })}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${book.title}: Taschenbuch bei Amazon (öffnet in einem neuen Tab)`}
                        className={`${BUTTON_CLASS} bg-[#FFD166] text-[#07111f] hover:bg-[#ffe099]`}
                      >
                        Taschenbuch bei Amazon
                      </a>
                      {book.ebookUrl ? (
                        <a
                          href={book.ebookUrl}
                          {...trackAttributes("amazon-click", { book: `${book.slug}-ebook` })}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${book.title}: Kindle-eBook bei Amazon (öffnet in einem neuen Tab)`}
                          className={`${BUTTON_CLASS} border border-white/20 text-white hover:bg-white/10`}
                        >
                          Kindle-eBook
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(buildBooksStructuredData()).replace(/</g, "\\u003c"),
            }}
          />
          <PublicLegalFooter variant="dark" />
        </div>
      </main>
    </>
  );
}
