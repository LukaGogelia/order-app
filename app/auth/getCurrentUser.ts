import { cookies } from "next/headers";
import prisma from "@/prisma/client";

export async function getCurrentUser() {
  const sessionId = cookies().get("sessionId")?.value;
  if (!sessionId) return null;

  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });

  if (!session) return null;
  if (session.expiresAt < new Date()) return null;

  return session.user; // has personalNumber + role
}
