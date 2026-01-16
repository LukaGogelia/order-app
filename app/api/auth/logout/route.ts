import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import prisma from "@/prisma/client";

export async function POST() {
  const sessionId = cookies().get("sessionId")?.value;

  if (sessionId) {
    await prisma.session.deleteMany({ where: { id: sessionId } });
    cookies().set("sessionId", "", { path: "/", maxAge: 0 });
  }

  return NextResponse.json({ ok: true });
}
