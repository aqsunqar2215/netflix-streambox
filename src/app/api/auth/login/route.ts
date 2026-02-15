import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/session";
import { createSupabaseClient } from "@/lib/supabase";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid login payload." }, { status: 400 });
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase.rpc("nf_login", {
    p_email: parsed.data.email,
    p_password: parsed.data.password,
  });

  if (error) {
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }

  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  }

  const user = data as { id: string; email: string; full_name: string };
  const token = await createSessionToken({
    id: user.id,
    email: user.email,
    fullName: user.full_name,
  });

  const cookieStore = await cookies();
  cookieStore.set({
    name: SESSION_COOKIE_NAME,
    value: token,
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ user: { id: user.id, email: user.email, fullName: user.full_name } });
}
