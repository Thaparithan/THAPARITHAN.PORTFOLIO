import { NextResponse } from "next/server";
import { getMergedProjects } from "@/lib/github";

export const revalidate = 1800;

export async function GET() {
  const result = await getMergedProjects();
  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
