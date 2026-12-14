import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNewsPosts } from "@/lib/news";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "News updates | Painted Dog Conservation",
  description: "The latest news, reports and updates from Painted Dog Conservation.",
};

export default async function NewsPage() {
  const posts = await getNewsPosts();

  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            News updates
          </p>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
            The latest from the{" "}
            <span className="italic text-brand">field</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16">
        {posts.length === 0 ? (
          <p className="text-center text-ink/70">No news has been posted yet.</p>
        ) : (
          <ul className="space-y-14">
            {posts.map((post) => (
              <li key={post.id}>
                <article>
                  <Link
                    href={`/news/${post.slug}`}
                    className="group block"
                    aria-label={post.title}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-cream">
                      {post.imageUrl ? (
                        <Image
                          src={post.imageUrl}
                          alt=""
                          fill
                          sizes="(min-width: 896px) 896px, 100vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Image
                            src="/images/logo.png"
                            alt=""
                            width={120}
                            height={116}
                            className="opacity-70"
                          />
                        </div>
                      )}
                    </div>
                  </Link>

                  <div className="mt-6">
                    <p className="text-xs uppercase tracking-widest text-ink/60">
                      {formatDate(post.publishedAt)}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl leading-tight">
                      <Link href={`/news/${post.slug}`} className="hover:text-brand">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 leading-relaxed text-ink/80">{post.summary}</p>

                    {post.tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-brand"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    <Link
                      href={`/news/${post.slug}`}
                      className="mt-5 inline-block text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-dark"
                    >
                      Read more
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}