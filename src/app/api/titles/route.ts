import { NextResponse } from "next/server";

import { createSupabaseClient } from "@/lib/supabase";

export async function GET() {
  const supabase = createSupabaseClient();

  const { data, error } = await supabase
    .from("nf_titles")
    .select("*")
    .order("featured_rank", { ascending: true });

  if (error) {
    return NextResponse.json({ error: "Failed to fetch titles." }, { status: 500 });
  }

  return NextResponse.json({ titles: data ?? [] });
}
