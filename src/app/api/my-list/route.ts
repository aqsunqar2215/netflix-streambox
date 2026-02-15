import { NextResponse } from "next/server";
import { z } from "zod";

import { getSessionUser } from "@/lib/auth";
import { createSupabaseClient } from "@/lib/supabase";

const myListSchema = z.object({
  titleId: z.string().uuid(),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("nf_my_list")
    .select("title_id")
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: "Failed to fetch list." }, { status: 500 });
  }

  return NextResponse.json({
    titleIds: (data ?? []).map((row) => row.title_id as string),
  });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = myListSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const supabase = createSupabaseClient();
  const { error } = await supabase.from("nf_my_list").upsert({
    user_id: user.id,
    title_id: parsed.data.titleId,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to add title." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = myListSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const supabase = createSupabaseClient();
  const { error } = await supabase
    .from("nf_my_list")
    .delete()
    .eq("user_id", user.id)
    .eq("title_id", parsed.data.titleId);

  if (error) {
    return NextResponse.json({ error: "Failed to remove title." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
