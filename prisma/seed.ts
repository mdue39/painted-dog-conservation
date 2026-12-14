import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

type PublicationSeed = {
  authors: string;
  year: number;
  title: string;
  source?: string;
};

type NewsSeed = {
  title: string;
  slug: string;
  summary: string;
  body: string;
  imageCaption?: string;
  linkUrl?: string;
  linkLabel?: string;
  tags: string[];
  published: boolean;
  publishedAt: Date;
};

const reportYears = [2024, 2023, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014];

const publications: PublicationSeed[] = [
  {
    authors: "Sandoval Serés, ME",
    year: 2024,
    title:
      "Impact of interspecific competition on African wild dogs (Lycaon pictus) in an ecosystem with artificial perennial water provision",
    source: "Thesis, Oxford University Research Archive",
  },
  {
    authors:
      "Elisa Sandoval-Serés, Moreangels Mbizah, Shepherd Phiri, Simbarashe Pride Chatikobo, Marion Valeix, Esther van der Meer, Egil Dröge, Daphine Madhlamoto, Hillary Madzikanda, Peter Blinston, Andrew J. Loveridge",
    year: 2024,
    title:
      "Food resource competition between African wild dogs and larger carnivores in an ecosystem with artificial water provision",
    source: "Wiley Online Library, Ecology and Evolution",
  },
  {
    authors: "Van der Meer, E., Mutonhori, T., Ngwenya, N., Madzikanda, H.",
    year: 2022,
    title:
      "Coprophagy of African wild dog faeces by spotted hyenas and hooded vultures in Mana Pools National Park, Zimbabwe",
    source: "African Journal of Ecology 60: 87-90",
  },
  {
    authors:
      "Elisa Sandoval-Seres, Washington Moyo, Daphine Madhlamoto, Hillary Madzikanda, Peter Blinston, Robynne Kotze, Esther van der Meer, Andrew Loveridge",
    year: 2022,
    title:
      "Long-distance African wild dog dispersal within the Kavango-Zambezi transfrontier conservation area",
    // CHECK: the journal was cut off in the screenshot, so no source yet
  },
  {
    authors:
      "Pays, O., Blanchard, P., Chamaillé-James, S., Valeix, M., Macdonald, D.W., Périquet, S., van der Meer, E., Duncan, P., Mtare, G., Fritz, H.",
    year: 2020,
    title:
      "Disentangling the roles of bottom-up and top-down drivers in the trade-off between food acquisition and safety in prey with multiple predators",
    source: "Functional Ecology, 35: 435-449",
  },
  {
    authors: "Van der Meer, E., Hennessy, C., Mpofu, J., Blinston, P.",
    year: 2019,
    title:
      "African wild dogs kleptoparasitizing cheetahs in Hwange National Park, Zimbabwe",
    source: "CATnews, 70: 8-9",
  },
  {
    authors:
      "Van der Meer, E., Lyon, N., Mutonhori, T., Mandisodza-Chikerema, R., Blinston, P.",
    year: 2019,
    title:
      "Dangerous game: preferential predation on baboons by African wild dogs in Mana Pools National Parks, Zimbabwe",
    source: "Behaviour, 156: 37-58",
  },
  {
    authors: "Armstrong, E.E. et al.",
    year: 2018,
    title:
      "Cost-effective assembly of the African wild dog (Lycaon pictus) genome using linked reads",
    source: "GigaScience, 8: 1-10",
  },
  {
    authors: "Van der Meer, E., Rasmussen, G.S.A., Fritz, H.",
    year: 2015,
    title:
      "Using an energetic cost–benefit approach to identify ecological traps: the case of the African wild dog",
    source: "Animal Conservation 18: 359-366",
  },
  {
    authors: "Van der Meer, E., Fritz, H., Pays, O.",
    year: 2015,
    title:
      "Anti-predator behaviour of kudu and impala in response to mimicked African wild dog presence: do age and sex matter?",
    source: "Behaviour 152: 1209-1228",
  },
  {
    authors: "Van der Meer, E., Fritz, H., Blinston, P., Rasmussen, G.S.A.",
    year: 2013,
    title:
      "Ecological trap in the buffer zone of a protected area: effects of indirect anthropogenic mortality on the African wild dog Lycaon pictus",
    source: "Oryx 48: 285-293",
  },
  {
    authors: "Van der Meer, E., Mpofu, J., Rasmussen, G.S.A., Fritz, H.",
    year: 2013,
    title:
      "Characteristics of African wild dog natal dens selected under different interspecific predation pressures",
    source: "Mammalian Biology 78: 336-343",
  },
  {
    authors: "Van der Meer, E., Rasmussen, G.S.A., Muvengwi, J., Fritz, H.",
    year: 2013,
    title:
      "Foraging costs, hunting success and its implications for African wild dog (Lycaon pictus) conservation inside and outside a protected area",
    source: "African Journal of Ecology 52: 69-76",
  },
  {
    authors: "Van der Meer, E., Pays, O., Fritz, H.",
    year: 2012,
    title:
      "The effect of simulated African wild dog presence on antipredator behaviour of kudu and impala",
    source: "Ethology 188: 1-12",
  },
  {
    authors: "Van der Meer, E., Moyo, M., Rasmussen, G.S.A., Fritz, H.",
    year: 2011,
    title:
      "An empirical and experimental test of risk and costs of kleptoparasitism for African wild dogs (Lycaon pictus) inside and outside a protected area",
    source: "Behavioral Ecology 22: 985-992",
  },
  {
    authors: "Van der Meer, E.",
    year: 2011,
    title:
      "Is the Grass Greener on the Other Side? Testing the Ecological Trap Hypothesis for African Wild Dogs (Lycaon pictus) in and Around Hwange National Park, Zimbabwe",
    // The site wrote "Bernhard"; the university's name is spelled Bernard
    source: "PhD thesis, l'Université Claude Bernard – Lyon 1, Lyon, France",
  },
];

const newsPosts: NewsSeed[] = [
  {
    title: "PDC 2025 Annual Report",
    slug: "pdc-2025-annual-report",
    summary:
      "Decisive action, intensive field operations, and measurable conservation outcomes defined 2025. Central to the year was the protection of the Umkhonto Pack, whose successful denning in a high-risk poaching area tested and demonstrated the strength of Painted Dog Conservation's integrated model of research, anti-poaching, and community engagement.",
    body: "Decisive action, intensive field operations, and measurable conservation outcomes defined 2025. Central to the year was the protection of the Umkhonto Pack, whose successful denning in a high-risk poaching area tested and demonstrated the strength of Painted Dog Conservation's integrated model of research, anti-poaching, and community engagement.",
    linkUrl: "https://heyzine.com/flip-book/e27f78fae3.html",
    linkLabel: "Read full annual report",
    tags: [],
    published: true,
    publishedAt: new Date("2026-03-31"),
  },
  {
    title: "Reflecting on 2024: Annual Report",
    slug: "reflecting-on-2024-annual-report",
    summary:
      "As we reflect on 2024, it is with immense pride and gratitude that we acknowledge the collective effort that has gone into protecting painted dogs and the broader ecosystem they inhabit.",
    body: "As we reflect on 2024, it is with immense pride and gratitude that we acknowledge the collective effort that has gone into protecting painted dogs and the broader ecosystem they inhabit. This year's successes were not achieved in isolation but through the unwavering dedication of our team, whose commitment and resilience remain the backbone of our conservation efforts. Our scouts, researchers, educators, and support staff have worked tirelessly to ensure that every patrol, every school visit, and every data point collected contributes to a brighter future for these painted dogs.",
    imageCaption: "The Nyamepi Pack in Mana Pools, captured by Stijn Cavens",
    linkUrl: "/reports/pdc-annual-report-2024.pdf",
    linkLabel: "Read full annual report",
    tags: [],
    published: true,
    publishedAt: new Date("2025-03-28"),
  },
  {
    title: "PDC Annual Report 2023",
    slug: "pdc-annual-report-2023",
    summary:
      "2023 was a year when we really saw the impact of the work we have undertaken during the past 25+ years.",
    body: "2023 was a year when we really saw the impact of the work we have undertaken during the past 25+ years. For the first time ever we have seen three if not five packs of painted dogs utilising the buffer zone in our core operating area. Three packs denned in the area and we deployed the full extent of our resources to try and protect them, which was successful on the whole but not without tragedy.",
    linkUrl: "/reports/pdc-annual-report-2023.pdf",
    linkLabel: "Read full annual report",
    tags: [
      "Anti-poaching",
      "Community",
      "Conservation",
      "Education",
      "Monitoring",
      "Communication",
    ],
    published: true,
    publishedAt: new Date("2024-04-04"),
  },
];

async function main() {
  for (const year of reportYears) {
    await prisma.annualReport.upsert({
      where: { year },
      update: {},
      create: { year, title: `PDC Research Report ${year}` },
    });
  }

  for (const publication of publications) {
    const existing = await prisma.publication.findFirst({
      where: { title: publication.title },
    });
    if (!existing) {
      await prisma.publication.create({ data: publication });
    }
  }

  for (const post of newsPosts) {
    await prisma.newsPost.upsert({
      where: { slug: post.slug },
      update: { linkUrl: post.linkUrl, linkLabel: post.linkLabel },
      create: post,
    });
  }
}

main()
  .then(() => console.log("Seed finished"))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());