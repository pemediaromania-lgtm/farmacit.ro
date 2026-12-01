import type { Metadata } from "next";

// Oferta de advertorial a rețelei TIC Network (cerută de Paul, 2026-12-01): bannerul din caruselul de oferte duce aici,
// iar contactul se face direct pe WhatsApp, cu mesajul deja scris.
const SITE = "farmatic.ro";
const WHATSAPP = `https://wa.me/40751514597?text=${encodeURIComponent(`Vreau advertorial pe ${SITE}`)}`;
const NETWORK = ["farmatic.ro", "libratic.ro", "intimatic.ro", "jucatic.ro"];

export const metadata: Metadata = {
  title: `Advertorial pe ${SITE}: 10 euro`,
  description: `Publică un advertorial pe ${SITE}, site din rețeaua TIC Network, cu 10 euro. Ne scrii pe WhatsApp și stabilim detaliile.`,
  alternates: { canonical: "/advertorial" },
};

export default function AdvertorialPage() {
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <h1 className="text-3xl font-bold text-stone-900 [overflow-wrap:break-word] sm:text-4xl">Advertorial pe {SITE} cu 10 euro</h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          Publicăm articolul tău pe {SITE}, unul dintre site-urile rețelei TIC Network. Scrie-ne pe WhatsApp ce vrei să
          promovezi și îți răspundem cu detaliile.
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#1f8f4e] px-7 py-3.5 text-lg font-semibold text-white shadow-sm hover:bg-[#187540] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.33 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.43 1.32-1.97 1.37-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
          </svg>
          Scrie-ne pe WhatsApp
        </a>
        <p className="mt-3 text-sm text-stone-600">
          sau sună la <a href="tel:+40751514597" className="font-semibold text-stone-900 underline underline-offset-4">0751 514 597</a>
        </p>
        <p className="mt-8 text-sm text-stone-600">
          Rețeaua TIC Network: {NETWORK.map((s, i) => (
            <span key={s}>
              {i > 0 && ", "}
              <a href={`https://${s === "jucatic.ro" ? "" : "www."}${s}/advertorial`} className="underline underline-offset-4 hover:text-stone-900">
                {s}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/promo/advertorial-tic-network-640.webp"
        alt="Advertorial 10 euro, disponibil în rețeaua TIC Network: Farmatic, Jucatic, Intimatic, Libratic"
        width={640}
        height={640}
        className="w-full rounded-3xl shadow-lg"
      />
    </div>
  );
}
