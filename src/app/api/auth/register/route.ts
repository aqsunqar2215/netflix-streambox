import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/session";
import { createSupabaseClient } from "@/lib/supabase";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().trim().min(2).max(80),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid registration payload." }, { status: 400 });
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase.rpc("nf_register", {
    p_email: parsed.data.email,
    p_password: parsed.data.password,
    p_full_name: parsed.data.fullName,
  });

  if (error) {
    const isDuplicate = error.message.includes("EMAIL_EXISTS");
    return NextResponse.json(
      { error: isDuplicate ? "Email already registered." : "Registration failed." },
      { status: 400 },
    );
  }

  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "Registration failed." }, { status: 400 });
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
