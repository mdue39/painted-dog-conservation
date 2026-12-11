"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";

export default function AuthButtons() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  if (isPending) return null;

  if (session) {
    return (
      <div className="flex items-center gap-4 text-sm">
        <span className="hidden text-ink/70 sm:inline">Hi, {session.user.name.split(" ")[0]}</span>
        <button
          onClick={async () => {
            await signOut();
            router.push("/");
            router.refresh();
          }}
          className="rounded-full border border-brand px-5 py-2 font-semibold text-brand transition hover:bg-brand hover:text-white"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <Link href="/login" className="font-semibold hover:text-brand">Log in</Link>
      <Link
        href="/signup"
        className="rounded-full bg-brand px-5 py-2 font-semibold text-white transition hover:bg-brand-dark"
      >
        Sign up
      </Link>
    </div>
  );
}