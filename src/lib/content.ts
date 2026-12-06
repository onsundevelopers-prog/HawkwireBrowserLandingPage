export type PreviewSource = {
  type: string;
  title: string;
  domain: string;
  meta: string;
  flag?: string;
};

export type PreviewResult = {
  query: string;
  overview: string;
  sources: PreviewSource[];
};

export const searchPreviews: PreviewResult[] = [
  {
    query: "Does time-restricted eating hurt endurance?",
    overview:
      "Time-restricted eating appears to reduce body mass without a clear loss of endurance capacity in trained athletes, though the trials are small and short. Effects depend on whether the eating window falls before or after training, and several studies find no meaningful difference at all.",
    sources: [
      {
        type: "Peer-reviewed study",
        title:
          "Time-restricted eating and endurance performance in trained runners",
        domain: "endurancescience.example",
        meta: "2019 · randomised trial · 42 participants",
      },
      {
        type: "Review",
        title: "Fasting strategies for endurance athletes: a systematic review",
        domain: "sportsnutritionreview.example",
        meta: "2021 · cites 58 studies",
      },
      {
        type: "Training blog",
        title: "Why I fast before long runs",
        domain: "thelongrun.example",
        meta: "No publication date found",
        flag: "Undated",
      },
    ],
  },
  {
    query: "What actually cools a city block?",
    overview:
      "Street trees and permeable surfaces lower surface temperature more reliably than reflective paint on its own, but the effect depends on water and maintenance. Studies disagree about how far the cooling carries beyond a single block.",
    sources: [
      {
        type: "Municipal report",
        title: "Surface temperature after three summers of street-tree planting",
        domain: "urbanclimate.example",
        meta: "2023 · city environmental office",
      },
      {
        type: "Peer-reviewed study",
        title: "Trade-offs between reflective roofs and urban tree canopy",
        domain: "buildingsandheat.example",
        meta: "2020 · cites 34 studies",
      },
      {
        type: "News explainer",
        title: "The simple fix that isn't: painting roofs white",
        domain: "citydesk.example",
        meta: "No author listed",
        flag: "No author",
      },
    ],
  },
  {
    query: "Microplastics in drinking water",
    overview:
      "Most tap-water surveys find plastic particles at low concentrations, but the health consequences at those levels are not established. Bottled water shows higher counts in some samples, and methods vary enough that the numbers are hard to compare.",
    sources: [
      {
        type: "Public health report",
        title: "Microplastics in drinking water: exposure and open questions",
        domain: "publichealth.example",
        meta: "2022 · 61 pages",
      },
      {
        type: "Peer-reviewed study",
        title: "Particle counts in bottled and tap water across 12 cities",
        domain: "waterresearch.example",
        meta: "2021 · methods compared",
      },
      {
        type: "Consumer article",
        title: "How worried should you be about microplastics?",
        domain: "wellnessdigest.example",
        meta: "No publication date found",
        flag: "Undated",
      },
    ],
  },
];

export type SampleSource = {
  id: string;
  title: string;
  domain: string;
  kind: string;
  published: string;
  author: string;
  citations: string;
  checks: Array<{
    label: string;
    state: "found" | "missing" | "unclear";
    detail: string;
  }>;
  summary: string;
};

export const sampleSources: SampleSource[] = [
  {
    id: "study",
    title: "Effects of time-restricted eating on endurance capacity",
    domain: "endurancescience.example",
    kind: "Peer-reviewed study",
    published: "12 March 2019",
    author: "Listed, with institutional affiliation",
    citations: "41 references, 7 datasets",
    summary:
      "A randomised trial with a stated eating window, measured performance outcomes and a methods section. The authors report no clear drop in endurance capacity over eight weeks, and note the sample was small.",
    checks: [
      {
        label: "Domain type",
        state: "found",
        detail: "Journal publisher, recognised in this field",
      },
      {
        label: "Publication date",
        state: "found",
        detail: "Stated on the article and in its citation record",
      },
      { label: "Author", state: "found", detail: "Two named authors, affiliated" },
      {
        label: "Cites primary data",
        state: "found",
        detail: "Methods and data tables are included",
      },
    ],
  },
  {
    id: "review",
    title: "Fasting strategies for endurance athletes: a systematic review",
    domain: "sportsnutritionreview.example",
    kind: "Review",
    published: "4 August 2021",
    author: "Listed",
    citations: "Cites 58 studies",
    summary:
      "A secondary source that gathers trials rather than running one. Useful for seeing where the evidence agrees, less useful for judging a single claim in isolation.",
    checks: [
      { label: "Domain type", state: "found", detail: "Review journal" },
      { label: "Publication date", state: "found", detail: "Stated" },
      { label: "Author", state: "found", detail: "Listed" },
      {
        label: "Cites primary data",
        state: "unclear",
        detail: "Cites studies, not the underlying datasets",
      },
    ],
  },
  {
    id: "municipal",
    title: "Surface temperature after three summers of street-tree planting",
    domain: "urbanclimate.example",
    kind: "Municipal report",
    published: "June 2023",
    author: "City environmental office",
    citations: "Links its measurement methods",
    summary:
      "A government report with measured temperature data, but no independent review. Good for local conditions; it will not tell you what happens in another climate.",
    checks: [
      { label: "Domain type", state: "found", detail: "Government body" },
      { label: "Publication date", state: "found", detail: "Stated" },
      { label: "Author", state: "found", detail: "Office named, individuals not" },
      {
        label: "Cites primary data",
        state: "found",
        detail: "Measurement method published alongside",
      },
    ],
  },
  {
    id: "news",
    title: "The simple fix that isn't: painting roofs white",
    domain: "citydesk.example",
    kind: "News explainer",
    published: "No publication date found",
    author: "Not listed",
    citations: "Quotes two researchers",
    summary:
      "Reporting that checks with researchers, but the page carries no date and no byline. The reporting may be sound; the page doesn't give you a way to know when it was written.",
    checks: [
      { label: "Domain type", state: "found", detail: "News publication" },
      {
        label: "Publication date",
        state: "missing",
        detail: "Not shown on the page or in metadata",
      },
      { label: "Author", state: "missing", detail: "No byline" },
      {
        label: "Cites primary data",
        state: "unclear",
        detail: "Quotes researchers, does not link the work",
      },
    ],
  },
  {
    id: "blog",
    title: "Why I fast before long runs",
    domain: "thelongrun.example",
    kind: "Personal blog",
    published: "February 2018",
    author: "Named, no affiliation",
    citations: "No outgoing citations",
    summary:
      "First-person experience, not a controlled observation. Worth reading as a training diary, not as evidence about what happens to most athletes.",
    checks: [
      { label: "Domain type", state: "found", detail: "Personal site" },
      { label: "Publication date", state: "found", detail: "Stated" },
      { label: "Author", state: "found", detail: "Named, no affiliation" },
      {
        label: "Cites primary data",
        state: "missing",
        detail: "No sources linked",
      },
    ],
  },
];
