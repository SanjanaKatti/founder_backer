import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PortfolioGrid from "../components/PortfolioGrid";
import { portfolioCategories, portfolioCompanies } from "../data/portfolio";
import { FloatingContactBar } from "../components/ContactActions";

export const metadata: Metadata = {
  title: "Portfolio | Founder Backer Capital",
  description:
    "Explore portfolio companies backed by Founder Backer Capital (Eagle10 Ventures) across fintech, mobility, AI, and more.",
};

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-medium tracking-widest text-gold uppercase">
            Portfolio
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
            Companies we&apos;ve backed
          </h1>
          <p className="mt-4 max-w-2xl text-muted leading-relaxed">
            Filter by sector and explore spotlight pages for each portfolio
            company — their story, location, and key highlights.
          </p>

          <div className="mt-12">
            <PortfolioGrid
              companies={portfolioCompanies}
              categories={portfolioCategories}
            />
          </div>
        </div>
      </main>
      <Footer />
      <FloatingContactBar />
    </>
  );
}
