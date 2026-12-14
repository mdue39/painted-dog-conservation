"use server";

import prisma from "@/lib/prisma";

export type SubscribeResult = { ok: boolean; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeToNewsletter(
  email: string,
  honeypot: string,
): Promise<SubscribeResult> {
  // Bots fill in hidden fields; real people never see them
  if (honeypot) {
    return { ok: true, message: "Thank you! You are on the list." };
  }

  const cleaned = email.trim().toLowerCase();

  if (cleaned.length > 254 || !EMAIL_PATTERN.test(cleaned)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  try {
    await prisma.subscriber.upsert({
      where: { email: cleaned },
      update: {},
      create: { email: cleaned },
    });
    return { ok: true, message: "Thank you! You are on the list." };
  } catch (error) {
    console.error("Newsletter signup failed", error);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}