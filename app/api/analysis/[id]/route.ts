// app/api/analysis/[id]/route.ts
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongo";

const DB_NAME = process.env.MONGODB_DB || "applyaway";
const COLLECTION = "resume_analyses";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const analysis = await db
      .collection(COLLECTION)
      .findOne({ _id: new ObjectId(id) });

    if (!analysis) {
      return NextResponse.json(
        { error: "Analysis not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(analysis);
  } catch (err: any) {
    console.error("Error fetching analysis:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to fetch analysis" },
      { status: 500 }
    );
  }
}
