import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-lg font-semibold">Founder Backer Capital</p>
            <p className="mt-1 text-sm text-gold">Eagle10 Ventures</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Early-stage technology-focused angel syndicate backing scalable,
              global startups from India since 2021.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest text-white/40 uppercase">
                Navigate
              </p>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>
                  <Link href="/#about" className="hover:text-gold">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="hover:text-gold">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/#ecosystem" className="hover:text-gold">
                    Ecosystem Map
                  </Link>
                </li>
                <li>
                  <Link href="/#fit-check" className="hover:text-gold">
                    Fit Check
                  </Link>
                </li>
                <li>
                  <Link href="/pitch" className="hover:text-gold">
                    Submit Pitch
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-gold">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium tracking-widest text-white/40 uppercase">
                Industry
              </p>
              <p className="mt-3 text-sm text-white/70">Financial Services</p>
              <p className="mt-1 text-sm text-white/50">Angel Syndicate</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Founder Backer Capital (Eagle10 Ventures).
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
