import { NextResponse } from "next/server";
import { getSearchDocuments } from "@/lib/content";

// Built once at build time as a static JSON file for lazy client-side search.
export const dynamic = "force-static";

export async function GET() {
  const documents = await getSearchDocuments();
  return NextResponse.json(documents);
}
