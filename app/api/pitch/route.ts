import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_DECK_TYPES,
  MAX_DECK_SIZE_BYTES,
  validatePitchFields,
  type PitchSubmission,
} from "@/app/lib/pitch";

const SUBMISSIONS_DIR = path.join(process.cwd(), "data", "submissions");

async function ensureSubmissionsDir() {
  await fs.mkdir(SUBMISSIONS_DIR, { recursive: true });
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const fields = {
      companyName: String(formData.get("companyName") ?? ""),
      founderName: String(formData.get("founderName") ?? ""),
      email: String(formData.get("email") ?? ""),
      website: String(formData.get("website") ?? ""),
      stage: String(formData.get("stage") ?? ""),
      sector: String(formData.get("sector") ?? ""),
      traction: String(formData.get("traction") ?? ""),
      fundingAsk: String(formData.get("fundingAsk") ?? ""),
      description: String(formData.get("description") ?? ""),
    };

    const errors = validatePitchFields(fields);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    const deck = formData.get("deck");
    let deckFilename: string | undefined;

    if (deck instanceof File && deck.size > 0) {
      if (deck.size > MAX_DECK_SIZE_BYTES) {
        return NextResponse.json(
          {
            success: false,
            errors: { deck: "Pitch deck must be under 10 MB" },
          },
          { status: 400 },
        );
      }

      if (!ALLOWED_DECK_TYPES.includes(deck.type)) {
        return NextResponse.json(
          {
            success: false,
            errors: { deck: "Upload a PDF or PowerPoint file" },
          },
          { status: 400 },
        );
      }

      await ensureSubmissionsDir();
      const safeName = fields.companyName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 40);
      const ext = deck.name.split(".").pop() ?? "pdf";
      deckFilename = `${Date.now()}-${safeName}.${ext}`;
      const buffer = Buffer.from(await deck.arrayBuffer());
      await fs.writeFile(path.join(SUBMISSIONS_DIR, deckFilename), buffer);
    }

    const submission: PitchSubmission = {
      ...fields,
      website: fields.website || undefined,
      submittedAt: new Date().toISOString(),
      deckFilename,
    };

    await ensureSubmissionsDir();
    const metadataPath = path.join(
      SUBMISSIONS_DIR,
      `${Date.now()}-${submission.companyName.replace(/[^a-z0-9]+/gi, "-").slice(0, 30)}.json`,
    );
    await fs.writeFile(metadataPath, JSON.stringify(submission, null, 2));

    return NextResponse.json({
      success: true,
      message:
        "Your pitch has been received. Our team will review it and respond within 5 business days.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
