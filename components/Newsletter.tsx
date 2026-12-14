"use client";

import { useState, useTransition, type FormEvent } from "react";
import {
  subscribeToNewsletter,
  type SubscribeResult,
} from "@/app/actions/newsletter";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [result, setResult] = useState<SubscribeResult | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    startTransition(async () => {
      const response = await subscribeToNewsletter(email, honeypot);
      setResult(response);
      if (response.ok) setEmail("");
    });
  }

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="rounded-3xl bg-brand px-6 py-14 text-center text-white sm:px-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
          Stay connected
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl">
          Join our painted dog <span className="italic">community</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/90">
          Get news and updates about painted dogs and the work we do to save
          them.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setResult(null);
            }}
            placeholder="Enter your email address"
            className="flex-1 rounded-full bg-white px-6 py-3 text-sm text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-ink"
          />

          {/* Honeypot: hidden from people, filled in by bots */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >
            <label htmlFor="newsletter-website">Leave this field empty</label>
            <input
              id="newsletter-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-full bg-ink px-8 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
          >
            {isPending ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        <p aria-live="polite" className="mt-4 min-h-6 text-sm">
          {result?.message}
        </p>
      </div>
    </section>
  );
}