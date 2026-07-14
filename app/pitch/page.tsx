import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PitchForm from "../components/PitchForm";
import { FloatingContactBar } from "../components/ContactActions";

export const metadata: Metadata = {
  title: "Submit Your Pitch | Founder Backer Capital",
  description:
    "Submit your startup pitch to Founder Backer Capital (Eagle10 Ventures). Share your deck, traction, and vision.",
};

export default function PitchPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-widest text-gold uppercase">
            Founder Portal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
            Submit your pitch
          </h1>
          <p className="mt-4 text-muted leading-relaxed">
            Tell us about your startup, traction, and funding needs. We review
            every submission and respond to founders who align with our thesis
            within 5 business days.
          </p>

          <div className="mt-10 rounded-xl border border-border bg-white p-6 md:p-8">
            <PitchForm />
          </div>
        </div>
      </main>
      <Footer />
      <FloatingContactBar />
    </>
  );
}
