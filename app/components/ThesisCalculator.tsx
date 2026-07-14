"use client";

import Link from "next/link";
import { useState } from "react";
import { getWhatsAppUrl } from "@/app/data/config";

type Answer = Record<string, string>;

type Question = {
  id: string;
  question: string;
  options: { value: string; label: string; score: number }[];
};

const questions: Question[] = [
  {
    id: "stage",
    question: "What stage is your startup at?",
    options: [
      { value: "idea", label: "Idea / Pre-product", score: 15 },
      { value: "mvp", label: "MVP / Prototype", score: 20 },
      { value: "revenue", label: "Early revenue", score: 18 },
      { value: "scaling", label: "Scaling with traction", score: 12 },
    ],
  },
  {
    id: "tech",
    question: "How central is technology to your business?",
    options: [
      { value: "core", label: "Core product is technology", score: 25 },
      { value: "enabled", label: "Tech-enabled business model", score: 15 },
      { value: "traditional", label: "Traditional with some tech", score: 5 },
    ],
  },
  {
    id: "geography",
    question: "What's your geographic ambition?",
    options: [
      { value: "india-global", label: "India-first, global vision", score: 20 },
      { value: "india-only", label: "India-focused for now", score: 12 },
      { value: "global-day1", label: "Global from day one", score: 18 },
    ],
  },
  {
    id: "sector",
    question: "Which sector best describes you?",
    options: [
      { value: "fintech", label: "Fintech / Financial Services", score: 20 },
      { value: "ai", label: "AI / ML / Deep Tech", score: 20 },
      { value: "mobility", label: "Mobility / EV", score: 18 },
      { value: "b2b", label: "B2B SaaS / Enterprise", score: 15 },
      { value: "consumer", label: "Consumer / Marketplace", score: 12 },
      { value: "other", label: "Other", score: 8 },
    ],
  },
  {
    id: "traction",
    question: "What's your current traction?",
    options: [
      { value: "pre", label: "Pre-revenue, building product", score: 12 },
      { value: "early", label: "First paying customers", score: 18 },
      { value: "100k", label: "$100K+ ARR or equivalent", score: 15 },
      { value: "1m", label: "$1M+ ARR or equivalent", score: 10 },
    ],
  },
  {
    id: "team",
    question: "Tell us about your team",
    options: [
      { value: "solo", label: "Solo founder", score: 8 },
      { value: "cofounders", label: "2–3 co-founders", score: 15 },
      { value: "team", label: "Founding team of 4+", score: 12 },
    ],
  },
];

type FitResult = {
  level: "strong" | "good" | "potential" | "low";
  title: string;
  description: string;
  score: number;
};

function calculateFit(answers: Answer): FitResult {
  let score = 0;
  questions.forEach((q) => {
    const selected = answers[q.id];
    const option = q.options.find((o) => o.value === selected);
    if (option) score += option.score;
  });

  const maxScore = questions.reduce(
    (sum, q) => sum + Math.max(...q.options.map((o) => o.score)),
    0,
  );
  const percentage = Math.round((score / maxScore) * 100);

  if (percentage >= 75) {
    return {
      level: "strong",
      title: "Strong fit",
      description:
        "Your startup aligns well with our investment thesis. We'd love to review your pitch and schedule an intro call.",
      score: percentage,
    };
  }
  if (percentage >= 58) {
    return {
      level: "good",
      title: "Good fit",
      description:
        "There's meaningful alignment with what we look for. Submit your pitch and we'll take a closer look.",
      score: percentage,
    };
  }
  if (percentage >= 42) {
    return {
      level: "potential",
      title: "Potential fit",
      description:
        "Some areas align, but we typically invest earlier or more tech-centric. Feel free to reach out — we'd still like to learn more.",
      score: percentage,
    };
  }
  return {
    level: "low",
    title: "May not be the right match",
    description:
      "Based on your answers, we may not be the best fit right now. Consider revisiting as you hit key milestones, or connect with us on WhatsApp for guidance.",
    score: percentage,
  };
}

const levelStyles = {
  strong: "border-gold bg-gold/10 text-gold",
  good: "border-emerald-300 bg-emerald-50 text-emerald-800",
  potential: "border-amber-300 bg-amber-50 text-amber-800",
  low: "border-border bg-background text-muted",
};

export default function ThesisCalculator() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer>({});
  const [result, setResult] = useState<FitResult | null>(null);

  const current = questions[step];
  const progress = result
    ? 100
    : Math.round(((step + (answers[current?.id] ? 1 : 0)) / questions.length) * 100);

  function selectOption(questionId: string, value: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function next() {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setResult(calculateFit(answers));
    }
  }

  function back() {
    if (result) {
      setResult(null);
      setStep(questions.length - 1);
    } else if (step > 0) {
      setStep(step - 1);
    }
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setResult(null);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-navy/10">
        <div
          className="h-full rounded-full bg-gold transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-white p-8">
          <div
            className={`inline-flex rounded-full border px-4 py-1 text-sm font-semibold ${levelStyles[result.level]}`}
          >
            {result.title} · {result.score}%
          </div>
          <p className="mt-4 text-muted leading-relaxed">{result.description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {(result.level === "strong" || result.level === "good") && (
              <>
                <Link
                  href="/pitch"
                  className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-light"
                >
                  Submit your pitch
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-navy/20 px-6 py-3 text-sm font-medium text-navy hover:border-gold"
                >
                  Chat on WhatsApp
                </a>
              </>
            )}
            {result.level === "potential" && (
              <>
                <Link
                  href="/pitch"
                  className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-light"
                >
                  Submit pitch anyway
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-navy/20 px-6 py-3 text-sm font-medium text-navy hover:border-gold"
                >
                  Chat on WhatsApp
                </a>
              </>
            )}
            {result.level === "low" && (
              <a
                href={getWhatsAppUrl("Hi, I'd like guidance on whether Founder Backer is a fit for my startup.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-light"
              >
                Get guidance on WhatsApp
              </a>
            )}
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center justify-center px-6 py-3 text-sm text-muted hover:text-navy"
            >
              Retake quiz
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-white p-8">
          <p className="text-xs font-medium text-gold">
            Question {step + 1} of {questions.length}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-navy">
            {current.question}
          </h3>

          <div className="mt-6 space-y-3">
            {current.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectOption(current.id, option.value)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  answers[current.id] === option.value
                    ? "border-gold bg-gold/10 font-medium text-navy"
                    : "border-border text-muted hover:border-gold/40 hover:text-navy"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-between">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="text-sm text-muted hover:text-navy disabled:invisible"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!answers[current.id]}
              className="rounded-full bg-navy px-6 py-2.5 text-sm font-medium text-white hover:bg-navy-light disabled:opacity-40"
            >
              {step === questions.length - 1 ? "See results" : "Next →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
