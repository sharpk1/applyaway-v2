// app/api/analyze/route.ts
import { NextResponse } from "next/server";
export const runtime = "nodejs";

import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import OpenAI from "openai";
import clientPromise from "@/lib/mongo";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
const DB_NAME = process.env.MONGODB_DB || "applyaway";
const COLLECTION = "resume_analyses";

// ---------- OpenAI Analysis ----------
async function analyzeResumeWithOpenAI(payload: {
  userEmail: string;
  resumeText: string;
  targetRole?: string;
  jobDescription?: string | null;
}) {
  const system = `You are ApplyAway's Resume Analyst. Analyze a candidate's resume (plain text) and OPTIONAL target job description.
Return STRICT JSON only, following the provided schema exactly.
Do not include any extra keys, prose, markdown, or explanations.

Scoring rules:
- Each section's score is an integer 0–100.
- status = "excellent" if score ≥ 85, "good" if 70–84, else "needs-work".
- overallScore is a weighted or reasoned 0–100 integer, consistent with the sections.

Style rules for feedback/suggestions:
- Feedback: 1–2 sentences, specific and practical.
- Suggestions: 3–6 short bullets.
- strongPoints: 3–6 concise bullets.

Sections in order:
1) Contact Information
2) Professional Summary
3) Work History
4) Skills
5) Education

Output must validate against the schema. No markdown. No commentary.`;

  const user = JSON.stringify({
    userEmail: payload.userEmail,
    resumeText: payload.resumeText,
    targetRole: payload.targetRole ?? "",
    jobDescription: payload.jobDescription ?? null,
  });

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
    temperature: 0.2,
    max_tokens: 2000,
  });

  const jsonText = response.choices[0].message.content;
  return JSON.parse(jsonText!);
}

// ---------- Parsers ----------
async function parsePdfToText(buffer: Buffer): Promise<string> {
  const res = await pdfParse(buffer);
  return (res.text ?? "").trim();
}

async function parseDocxToText(buffer: Buffer): Promise<string> {
  const { value } = await mammoth.extractRawText({ buffer });
  return (value || "").trim();
}

function getExt(filename?: string) {
  if (!filename) return "";
  const i = filename.lastIndexOf(".");
  return i >= 0 ? filename.slice(i + 1).toLowerCase() : "";
}

// ---------- Route ----------
export async function POST(req: Request) {
  try {
    console.log("Starting analysis...");
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const userEmail = String(form.get("userEmail") || "");
    const targetRole = (form.get("targetRole") as string) || "";
    const jobDescription = (form.get("jobDescription") as string) || null;

    if (!file) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 });
    }
    if (!userEmail) {
      return NextResponse.json({ error: "Missing userEmail" }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File too large (max 10MB)" },
        { status: 400 }
      );
    }

    const arrayBuf = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);
    const ext = getExt(file.name);
    let resumeText = "";

    console.log("Parsing file with extension:", ext);

    if (ext === "pdf" || file.type === "application/pdf") {
      resumeText = await parsePdfToText(buffer);
    } else if (
      ext === "docx" ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      resumeText = await parseDocxToText(buffer);
    } else if (ext === "txt" || file.type === "text/plain") {
      resumeText = buffer.toString("utf8");
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload PDF or DOCX." },
        { status: 415 }
      );
    }

    console.log("Extracted text length:", resumeText.length);

    if (!resumeText || resumeText.length < 40) {
      return NextResponse.json(
        {
          error:
            "Could not extract text from resume. Please upload a clearer PDF/DOCX.",
        },
        { status: 400 }
      );
    }

    // 1) Analyze with OpenAI
    console.log("Calling OpenAI...");
    const analysis = await analyzeResumeWithOpenAI({
      userEmail,
      resumeText,
      targetRole,
      jobDescription,
    });

    // Ensure server-side timestamps/version
    analysis.version = analysis.version || "v1";
    analysis.createdAt = new Date().toISOString();
    analysis.targetRole = analysis.targetRole ?? targetRole ?? "";
    analysis.rawResumeText = resumeText;
    analysis.userEmail = userEmail;

    // 2) Store in MongoDB
    console.log("Storing in MongoDB...");
    const mongoClient = await clientPromise;
    const db = mongoClient.db(DB_NAME);
    const { insertedId } = await db.collection(COLLECTION).insertOne(analysis);

    // 3) Send email with link
    console.log("Sending email...");
    const base =
      process.env.NEXT_PUBLIC_APP_URL || "https://applyaway-v2.vercel.app";
    const magicLink = `${base}/resume-checker/analysis/${insertedId.toString()}`;

    await fetch(`${base}/api/send-resume-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: userEmail, magicLink }),
    });

    console.log("Analysis complete!");
    return NextResponse.json({ ok: true, id: insertedId.toString() });
  } catch (err: any) {
    console.error("Error in analyze route:", err);
    return NextResponse.json(
      { error: err?.message || "Analysis failed" },
      { status: 500 }
    );
  }
}
