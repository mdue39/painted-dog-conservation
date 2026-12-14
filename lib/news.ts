import { cacheLife, cacheTag } from "next/cache";
import prisma from "@/lib/prisma";

const listSelect = {
  id: true,
  title: true,
  slug: true,
  summary: true,
  imageUrl: true,
  tags: true,
  publishedAt: true,
} as const;

export async function getNewsPosts() {
  "use cache";
  cacheLife("hours");
  cacheTag("news");

  const posts = await prisma.newsPost.findMany({
    where: { published: true },
    select: listSelect,
    orderBy: { publishedAt: "desc" },
  });

  return posts.map((post) => ({
    ...post,
    publishedAt: post.publishedAt?.toISOString() ?? null,
  }));
}

export async function getNewsSlugs() {
  "use cache";
  cacheLife("hours");
  cacheTag("news");

  const posts = await prisma.newsPost.findMany({
    where: { published: true },
    select: { slug: true },
  });

  return posts.map((post) => post.slug);
}

export async function getNewsPost(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("news", `news-${slug}`);

  const post = await prisma.newsPost.findFirst({
    where: { slug, published: true },
    select: {
      id: true,
      title: true,
      slug: true,
      summary: true,
      body: true,
      imageUrl: true,
      imageCaption: true,
      linkUrl: true,
      linkLabel: true,
      tags: true,
      publishedAt: true,
    },
  });

  if (!post) return null;

  const [previous, next] = await Promise.all([
    post.publishedAt
      ? prisma.newsPost.findFirst({
          where: { published: true, publishedAt: { lt: post.publishedAt } },
          orderBy: { publishedAt: "desc" },
          select: { title: true, slug: true },
        })
      : null,
    post.publishedAt
      ? prisma.newsPost.findFirst({
          where: { published: true, publishedAt: { gt: post.publishedAt } },
          orderBy: { publishedAt: "asc" },
          select: { title: true, slug: true },
        })
      : null,
  ]);

  return {
    ...post,
    publishedAt: post.publishedAt?.toISOString() ?? null,
    previous,
    next,
  };
}