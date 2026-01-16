import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import prisma from "@/prisma/client";

export async function GET() {
  const sessionId = cookies().get("sessionId")?.value;
  if (!sessionId) return NextResponse.json({ user: null });

  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });

  if (!session) return NextResponse.json({ user: null });
  if (session.expiresAt < new Date()) return NextResponse.json({ user: null });

  // return only what you need
  return NextResponse.json({
    user: {
      personalNumber: session.user.personalNumber,
      role: session.user.role,
    },
  });
}
