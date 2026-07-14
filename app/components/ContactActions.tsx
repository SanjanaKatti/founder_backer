import { getWhatsAppUrl, siteConfig } from "@/app/data/config";

export default function ContactActions() {
  return (
    <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-xl border border-white/10 bg-navy-light p-8 transition-colors hover:border-gold/40"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-lg">
          💬
        </div>
        <h3 className="mt-4 text-lg font-semibold text-white">WhatsApp us</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          Prefer messaging? Reach us on WhatsApp for a fast response — especially
          popular with founders across India.
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold group-hover:text-gold-light">
          Start chat
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <div className="rounded-xl border border-white/10 bg-navy-light p-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-lg">
          ✉️
        </div>
        <h3 className="mt-4 text-lg font-semibold text-white">Email us</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          Founders and co-investors can also reach us directly by email.
        </p>
        <div className="mt-4 space-y-1">
          <a
            href={`mailto:${siteConfig.emails.founders}`}
            className="block text-sm font-medium text-gold hover:text-gold-light"
          >
            {siteConfig.emails.founders}
          </a>
          <a
            href={`mailto:${siteConfig.emails.investors}`}
            className="block text-sm text-white/60 hover:text-gold"
          >
            {siteConfig.emails.investors}
          </a>
        </div>
      </div>
    </div>
  );
}

export function FloatingContactBar() {
  return (
    <div className="fixed right-6 bottom-6 z-40">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-xl shadow-lg transition-transform hover:scale-105"
      >
        💬
      </a>
    </div>
  );
}
