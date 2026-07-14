export const PITCH_STAGES = [
  "Idea / Pre-product",
  "MVP / Prototype",
  "Early Revenue",
  "Scaling",
] as const;

export const PITCH_SECTORS = [
  "Fintech",
  "Mobility",
  "AI / ML",
  "B2B SaaS",
  "Consumer",
  "Marketplace",
  "Healthcare",
  "Deep Tech",
  "Other",
] as const;

export const MAX_DECK_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const ALLOWED_DECK_TYPES = [
  "application/pdf",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

export type PitchSubmission = {
  companyName: string;
  founderName: string;
  email: string;
  website?: string;
  stage: string;
  sector: string;
  traction: string;
  fundingAsk: string;
  description: string;
  submittedAt: string;
  deckFilename?: string;
};

export function validatePitchFields(data: Record<string, string>) {
  const errors: Record<string, string> = {};

  if (!data.companyName?.trim()) errors.companyName = "Company name is required";
  if (!data.founderName?.trim()) errors.founderName = "Founder name is required";
  if (!data.email?.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!data.stage) errors.stage = "Select your stage";
  if (!data.sector) errors.sector = "Select your sector";
  if (!data.traction?.trim()) errors.traction = "Share your traction metrics";
  if (!data.fundingAsk?.trim()) errors.fundingAsk = "Funding ask is required";
  if (!data.description?.trim()) {
    errors.description = "Tell us about your company";
  } else if (data.description.trim().length < 50) {
    errors.description = "Description must be at least 50 characters";
  }

  return errors;
}
