"use client";

import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const looksValid = /^\S+@\S+\.\S+$/.test(email);
    if (!looksValid) {
      setStatus("error");
      return;
    }

    // Later (Phase 2/3) we will send this to our back end
    // and save it in the database.
    setStatus("success");
    setEmail("");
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
              setStatus("idle");
            }}
            placeholder="Enter your email address"
            className="flex-1 rounded-full bg-white px-6 py-3 text-sm text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-ink"
          />
          <button
            type="submit"
            className="rounded-full bg-ink px-8 py-3 text-sm font-semibold text-white transition hover:bg-black"
          >
            Subscribe
          </button>
        </form>

        <p aria-live="polite" className="mt-4 min-h-6 text-sm">
          {status === "error" && "Please enter a valid email address."}
          {status === "success" && "Thank you! You are on the list."}
        </p>
      </div>
    </section>
  );
}