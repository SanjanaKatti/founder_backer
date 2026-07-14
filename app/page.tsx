import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PortfolioGrid from "./components/PortfolioGrid";
import EcosystemMap from "./components/EcosystemMap";
import ThesisCalculator from "./components/ThesisCalculator";
import ContactActions, { FloatingContactBar } from "./components/ContactActions";
import { stats, pillars, portfolioCategories } from "./data/content";
import { portfolioCompanies } from "./data/portfolio";

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,162,39,0.12)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(19,34,56,0.8)_0%,_transparent_70%)]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-widest text-gold uppercase">
              Financial Services · Angel Syndicate
            </p>
            <h1 className="text-4xl leading-tight font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
              Backing founders who build{" "}
              <span className="text-gold">global startups</span> from India
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              Founder Backer Capital (Eagle10 Ventures) is an early-stage,
              technology-focused angel syndicate. We invest in founders who
              leverage technology to create scalable, world-class companies.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/pitch"
                className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
              >
                Submit Your Pitch
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:text-gold"
              >
                View Portfolio
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-gold md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest text-gold uppercase">
                Overview
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
                An angel syndicate built for the next generation of Indian
                founders
              </h2>
            </div>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Founded in 2021, Founder Backer Capital—operating as Eagle10
                Ventures—is an early-stage technology-focused angel syndicate
                with a clear mission: to back founders who can leverage
                technology to build scalable and global startups from India.
              </p>
              <p>
                We operate at the intersection of financial services and venture
                investing, bringing together a syndicate of experienced angels
                who understand both the capital markets and the startup journey.
                Our portfolio spans fintech, mobility, AI, marketplaces, and
                more—united by a shared belief in technology-driven growth.
              </p>
              <p>
                Whether you&apos;re raising your first institutional check or
                looking for strategic angels who add more than capital, we&apos;re
                here to partner with you from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio preview */}
      <section id="portfolio" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-gold uppercase">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              Companies we&apos;ve backed
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Explore spotlight pages for each company — their story, sector,
              and location across India.
            </p>
          </div>

          <div className="mt-12">
            <PortfolioGrid
              companies={portfolioCompanies}
              categories={portfolioCategories}
              limit={6}
              showViewAll
            />
          </div>
        </div>
      </section>

      {/* Ecosystem Map */}
      <section id="ecosystem" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-gold uppercase">
              Ecosystem
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              India startup ecosystem map
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              See where our portfolio companies are building — filter by city
              and sector to explore our geographic and thematic spread.
            </p>
          </div>

          <div className="mt-12">
            <EcosystemMap />
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium tracking-widest text-gold uppercase">
              Investment Approach
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              What we look for
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted leading-relaxed">
              We partner with founders at the earliest stages who share our
              conviction in technology-led, globally ambitious businesses.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="relative rounded-xl border border-border bg-background p-8"
              >
                <span className="text-4xl font-bold text-gold/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thesis Fit Calculator */}
      <section id="fit-check" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-widest text-gold uppercase">
              Fit Check
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              Are we a fit for your startup?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Answer 6 quick questions about your stage, technology, and
              ambition. We&apos;ll suggest next steps based on our investment
              thesis.
            </p>
          </div>

          <div className="mt-12">
            <ThesisCalculator />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-navy py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-widest text-gold uppercase">
              Get in Touch
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready to build something global?
            </h2>
            <p className="mt-4 text-white/60 leading-relaxed">
              Message us on WhatsApp, email us directly, or submit your pitch.
            </p>
          </div>

          <ContactActions />
        </div>
      </section>

      <Footer />
      <FloatingContactBar />
    </>
  );
}
