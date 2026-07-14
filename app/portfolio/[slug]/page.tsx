import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  getCompanyBySlug,
  portfolioCompanies,
} from "../../data/portfolio";
import { FloatingContactBar } from "../../components/ContactActions";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return portfolioCompanies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: "Not Found" };

  return {
    title: `${company.name} | Portfolio | Founder Backer Capital`,
    description: company.story,
  };
}

export default async function CompanySpotlightPage({ params }: Props) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const related = portfolioCompanies.filter(
    (c) => c.category === company.category && c.slug !== company.slug,
  );

  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <Link
            href="/portfolio"
            className="text-sm text-muted hover:text-gold"
          >
            ← Back to portfolio
          </Link>

          <div className="mt-6 flex flex-wrap items-start gap-3">
            <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-medium text-gold">
              {company.category}
            </span>
            <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-muted">
              {company.city}, {company.region}
            </span>
            {company.founded && (
              <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-muted">
                Est. {company.founded}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            {company.name}
          </h1>
          <p className="mt-2 text-lg text-muted">{company.description}</p>

          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold hover:text-gold-light"
            >
              Visit website
              <span aria-hidden="true">↗</span>
            </a>
          )}

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="text-xs font-medium tracking-widest text-gold uppercase">
                Founding story
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{company.story}</p>
            </div>

            <div className="rounded-xl border border-border bg-white p-6">
              <h2 className="text-xs font-medium tracking-widest text-gold uppercase">
                Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {company.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <span className="mt-1 text-gold">●</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-border pt-12">
              <h2 className="text-lg font-semibold text-navy">
                More in {company.category}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/portfolio/${c.slug}`}
                    className="rounded-lg border border-border p-4 transition-colors hover:border-gold/40"
                  >
                    <p className="font-medium text-navy">{c.name}</p>
                    <p className="mt-1 text-sm text-muted">{c.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <FloatingContactBar />
    </>
  );
}
