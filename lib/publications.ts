import { cacheLife, cacheTag } from "next/cache";
import prisma from "@/lib/prisma";

export async function getPublications() {
  "use cache";
  cacheLife("hours");
  cacheTag("publications");

  return prisma.publication.findMany({
    select: {
      id: true,
      authors: true,
      year: true,
      title: true,
      source: true,
      url: true,
    },
    orderBy: [{ year: "desc" }, { title: "asc" }],
  });
}

export async function getAnnualReports() {
  "use cache";
  cacheLife("hours");
  cacheTag("annual-reports");

  return prisma.annualReport.findMany({
    select: {
      id: true,
      year: true,
      title: true,
      summary: true,
      fileUrl: true,
    },
    orderBy: { year: "desc" },
  });
}