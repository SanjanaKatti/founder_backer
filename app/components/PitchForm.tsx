"use client";

import { useState, type FormEvent } from "react";
import { PITCH_SECTORS, PITCH_STAGES } from "@/app/lib/pitch";

type FormErrors = Record<string, string>;

const initialForm = {
  companyName: "",
  founderName: "",
  email: "",
  website: "",
  stage: "",
  sector: "",
  traction: "",
  fundingAsk: "",
  description: "",
};

export default function PitchForm() {
  const [form, setForm] = useState(initialForm);
  const [deck, setDeck] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (deck) body.append("deck", deck);

    try {
      const res = await fetch("/api/pitch", { method: "POST", body });
      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Please fix the errors below.");
        return;
      }

      setStatus("success");
      setMessage(data.message);
      setForm(initialForm);
      setDeck(null);
      setErrors({});
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-gold/30 bg-gold/5 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-2xl">
          ✓
        </div>
        <h3 className="mt-4 text-xl font-semibold text-navy">Pitch submitted</h3>
        <p className="mt-2 text-muted">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-gold hover:text-gold-light"
        >
          Submit another pitch
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {status === "error" && message && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {message}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Company name" error={errors.companyName} required>
          <input
            type="text"
            value={form.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            className={inputClass(errors.companyName)}
            placeholder="Acme Technologies Pvt Ltd"
          />
        </Field>

        <Field label="Founder name" error={errors.founderName} required>
          <input
            type="text"
            value={form.founderName}
            onChange={(e) => updateField("founderName", e.target.value)}
            className={inputClass(errors.founderName)}
            placeholder="Your full name"
          />
        </Field>

        <Field label="Email" error={errors.email} required>
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputClass(errors.email)}
            placeholder="founder@company.com"
          />
        </Field>

        <Field label="Website" error={errors.website}>
          <input
            type="url"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
            className={inputClass(errors.website)}
            placeholder="https://yourcompany.com"
          />
        </Field>

        <Field label="Stage" error={errors.stage} required>
          <select
            value={form.stage}
            onChange={(e) => updateField("stage", e.target.value)}
            className={inputClass(errors.stage)}
          >
            <option value="">Select stage</option>
            {PITCH_STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Sector" error={errors.sector} required>
          <select
            value={form.sector}
            onChange={(e) => updateField("sector", e.target.value)}
            className={inputClass(errors.sector)}
          >
            <option value="">Select sector</option>
            {PITCH_SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Traction metrics" error={errors.traction} required>
        <textarea
          value={form.traction}
          onChange={(e) => updateField("traction", e.target.value)}
          rows={3}
          className={inputClass(errors.traction)}
          placeholder="Users, revenue, growth rate, key partnerships..."
        />
      </Field>

      <Field label="Funding ask" error={errors.fundingAsk} required>
        <input
          type="text"
          value={form.fundingAsk}
          onChange={(e) => updateField("fundingAsk", e.target.value)}
          className={inputClass(errors.fundingAsk)}
          placeholder="e.g. ₹2 Cr pre-seed"
        />
      </Field>

      <Field label="Company overview" error={errors.description} required>
        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          rows={5}
          className={inputClass(errors.description)}
          placeholder="What problem are you solving? What's your technology edge? Why now?"
        />
      </Field>

      <Field label="Pitch deck" error={errors.deck}>
        <div className="rounded-lg border-2 border-dashed border-border bg-background px-6 py-8 text-center">
          <input
            type="file"
            id="deck"
            accept=".pdf,.ppt,.pptx"
            className="hidden"
            onChange={(e) => setDeck(e.target.files?.[0] ?? null)}
          />
          <label htmlFor="deck" className="cursor-pointer">
            <p className="text-sm font-medium text-navy">
              {deck ? deck.name : "Upload PDF or PowerPoint"}
            </p>
            <p className="mt-1 text-xs text-muted">Max 10 MB · Optional but recommended</p>
          </label>
        </div>
      </Field>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-gold py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-gold-light disabled:opacity-60 md:w-auto md:px-12"
      >
        {status === "loading" ? "Submitting..." : "Submit Pitch"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-lg border px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold ${
    error ? "border-red-300 bg-red-50" : "border-border bg-white"
  }`;
}
