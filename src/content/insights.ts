export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
  body: ArticleBlock[];
};

export const categories = [
  "AI & Generative AI",
  "Engineering",
  "Workforce",
  "Cybersecurity",
  "Cloud",
  "Enterprise Integration",
] as const;

export const articles: Article[] = [
  {
    slug: "what-a-forward-deployed-engineer-actually-does",
    title: "What a Forward Deployed Engineer actually does — and why enterprises are hiring them",
    excerpt:
      "The FDE is not a renamed developer. It is a role built around the gap between a working product and a working deployment.",
    category: "Workforce",
    date: "2026-11-26",
    readingTime: "6 min read",
    author: "GCSoulful Engineering",
    body: [
      {
        type: "p",
        text: "The title Forward Deployed Engineer has moved from a handful of AI companies into mainstream enterprise hiring. As with most fast-spreading titles, the definition has blurred. In some job posts it means a solutions engineer. In others it is a software developer who is willing to travel. Neither captures what makes the role distinct.",
      },
      {
        type: "p",
        text: "An FDE sits at the point where software meets an organisation's actual operating reality. The product exists. The client has bought it. What remains is the part that no documentation fully covers: making it work inside a specific environment, with specific data, specific constraints and specific people.",
      },
      { type: "h2", text: "The three-part job" },
      {
        type: "p",
        text: "In practice, FDE work divides into three overlapping responsibilities.",
      },
      {
        type: "ul",
        items: [
          "Translation: understanding what the client means by 'it should just work', and converting that into technical requirements with acceptance criteria.",
          "Integration: writing the code, scripts and configuration that connect the product to the client's identity, data and workflow systems.",
          "Feedback: recognising which client-specific problems are actually product gaps, and getting that signal back to the core team in a form they can act on.",
        ],
      },
      {
        type: "p",
        text: "The third point is where most organisations underinvest. An FDE who only integrates is a contractor with a better title. An FDE who closes the loop changes the product roadmap based on field evidence.",
      },
      { type: "h2", text: "Why the role is growing now" },
      {
        type: "p",
        text: "Two shifts explain the demand. First, AI systems are probabilistic. A model that performs well in a demo can behave differently against a client's real data distribution, and someone has to notice and fix that in situ. Second, enterprise buyers increasingly expect vendors to deliver outcomes rather than licences. That expectation requires engineering presence at the customer, not just support tickets.",
      },
      {
        type: "quote",
        text: "The FDE is the person who discovers that the client's 'customer ID' is actually four different identifiers in three systems — and then writes the resolution logic.",
      },
      { type: "h2", text: "What to screen for" },
      {
        type: "p",
        text: "When hiring an FDE, the usual software engineering signals are necessary but not sufficient. We look for three additional traits:",
      },
      {
        type: "ul",
        items: [
          "Comfort with incomplete information — the ability to make a reasonable decision and document the assumption.",
          "Written clarity — because most of the role is explaining technical reality to non-technical stakeholders.",
          "Systems instinct — the ability to debug across application, data and infrastructure layers rather than staying in one.",
        ],
      },
      {
        type: "p",
        text: "If your organisation is deploying software into complex client environments, an FDE is often the difference between a contract that renews and one that quietly does not. It is a role worth defining carefully rather than borrowing the title.",
      },
    ],
  },
  {
    slug: "rag-in-production-five-failure-points",
    title: "RAG in production: five failure points nobody mentions",
    excerpt:
      "Retrieval-augmented generation demos well and fails quietly. These are the five places we see production systems break.",
    category: "AI & Generative AI",
    date: "2026-11-19",
    readingTime: "8 min read",
    author: "GCSoulful AI Practice",
    body: [
      {
        type: "p",
        text: "A retrieval-augmented generation system is straightforward to prototype and surprisingly difficult to operate. The prototype retrieves something relevant and produces a plausible answer. The production system has to retrieve the right thing, for the right user, from a corpus that changes weekly, without exceeding a latency budget or leaking a document the user should not see.",
      },
      {
        type: "p",
        text: "After building several of these systems, the same five failure points recur.",
      },
      { type: "h2", text: "1. Chunking decides quality more than the model" },
      {
        type: "p",
        text: "Most teams spend weeks comparing models and an afternoon on chunking. In practice, retrieval quality is dominated by how documents are split, how metadata is preserved and whether the chunk still makes sense when it arrives alone. A table split down the middle is not a useful answer.",
      },
      { type: "h2", text: "2. Retrieval is evaluated anecdotally" },
      {
        type: "p",
        text: "Teams test with a handful of queries they already know the answer to. That measures the system against the person who built it. A proper evaluation set includes real user questions, adversarial phrasing, ambiguous queries and questions with no answer in the corpus.",
      },
      { type: "h2", text: "3. Permission filtering is an afterthought" },
      {
        type: "p",
        text: "If the vector index contains documents from multiple tenants or permission levels, the retriever must apply access control before the model sees anything. Filtering after generation is too late — the content has already entered the prompt.",
      },
      { type: "h2", text: "4. Nobody measures cost per query" },
      {
        type: "p",
        text: "Long contexts are expensive. Reranking adds latency. A system that costs a few cents per query in testing can become a significant monthly line item at production volume. Instrument token usage per request from the first release.",
      },
      { type: "h2", text: "5. There is no regression suite" },
      {
        type: "p",
        text: "Prompts, models and documents all change. Without a regression suite, quality degrades invisibly. Every production RAG system needs a set of scored examples that runs on every change, with a threshold that blocks release.",
      },
      {
        type: "quote",
        text: "The demo answers the question you asked. Production has to answer the question the user actually meant.",
      },
      {
        type: "p",
        text: "None of this is exotic. It is ordinary engineering discipline applied to a system with a non-deterministic component. The teams that succeed treat evaluation, observability and access control as first-class requirements rather than follow-up work.",
      },
    ],
  },
  {
    slug: "staff-augmentation-vs-dedicated-teams",
    title: "Staff augmentation vs dedicated teams: choosing the right engagement model",
    excerpt:
      "Both models supply engineers. They solve different problems, and choosing wrongly costs more than the rate difference.",
    category: "Workforce",
    date: "2026-11-11",
    readingTime: "5 min read",
    author: "GCSoulful Workforce Team",
    body: [
      {
        type: "p",
        text: "Buyers often compare staff augmentation and dedicated teams on price per engineer. That comparison misses the point. The models differ in who owns coordination, how work is assigned and how quickly you can change direction.",
      },
      { type: "h2", text: "Staff augmentation" },
      {
        type: "p",
        text: "You add individuals to a team you already run. The client owns the roadmap, the ceremonies, the code review and the line management. Augmentation works well when you have strong technical leadership and a specific gap: a senior data engineer, a security specialist, a developer who knows a particular platform.",
      },
      {
        type: "ul",
        items: [
          "Best when the client has engineering management in place.",
          "Fastest to start for a well-defined role.",
          "Easy to scale up or down.",
          "Requires the client to integrate and direct the individual.",
        ],
      },
      { type: "h2", text: "Dedicated teams" },
      {
        type: "p",
        text: "You engage a complete squad with an embedded lead, responsible for a defined area of the roadmap. The supplier handles team composition, delivery management and continuity. This model works when the work is ongoing, the client's management bandwidth is limited, or the scope spans multiple disciplines.",
      },
      {
        type: "ul",
        items: [
          "Best for sustained product delivery over quarters, not weeks.",
          "Supplier owns team-level coordination and reporting.",
          "More resilient to individual absence.",
          "Higher commitment and less granular control for the client.",
        ],
      },
      { type: "h2", text: "A practical decision rule" },
      {
        type: "p",
        text: "Ask a simple question: who is responsible for the daily direction of the work? If the answer is your engineering manager, augmentation is usually right. If the answer is 'we do not have one for this area', a dedicated team with its own lead is the safer structure.",
      },
      {
        type: "p",
        text: "Many engagements combine both. A client might run a dedicated squad for a core product area while augmenting a separate platform team with one specialist. The important thing is to make the choice explicitly, rather than defaulting to whichever model the supplier prefers to sell.",
      },
    ],
  },
  {
    slug: "zero-trust-for-mid-market",
    title: "Zero trust for mid-market enterprises: a pragmatic starting sequence",
    excerpt:
      "You do not need a three-year programme. You need to close the gaps that attackers actually use, in the right order.",
    category: "Cybersecurity",
    date: "2026-10-30",
    readingTime: "7 min read",
    author: "GCSoulful Security Practice",
    body: [
      {
        type: "p",
        text: "Zero trust has a marketing problem. It is often presented as an all-encompassing architecture programme, which is discouraging for a mid-market organisation with two security staff and a pressing audit. In reality, the highest-value controls are specific and achievable.",
      },
      { type: "h2", text: "Start with identity, not network diagrams" },
      {
        type: "p",
        text: "The majority of serious incidents involve compromised credentials. Before segmenting networks, enforce multi-factor authentication on every externally reachable system, then on administrative access, then everywhere. Remove standing privileges and move to just-in-time access for administrative roles.",
      },
      { type: "h2", text: "Then close the internet-facing surface" },
      {
        type: "p",
        text: "Inventory what is actually exposed to the internet — including the forgotten staging environment and the marketing microsite nobody owns. Patch the exploitable vulnerabilities first, prioritised by whether they are reachable and whether exploitation is public.",
      },
      { type: "h2", text: "Make logging useful" },
      {
        type: "p",
        text: "Many organisations collect logs and never look at them. A smaller, focused detection set covering identity, endpoint and cloud control-plane events is more valuable than a large unmonitored pipeline. Write down what you would do for each alert before you enable it.",
      },
      { type: "h2", text: "Build the boring capabilities" },
      {
        type: "ul",
        items: [
          "Asset inventory that is actually maintained.",
          "A tested backup and restore process — not just a backup job.",
          "A documented incident response plan with named roles.",
          "A vulnerability management cadence with owners and deadlines.",
          "An offboarding process that revokes access the same day.",
        ],
      },
      {
        type: "quote",
        text: "Most breaches are not defeated by advanced tooling. They are defeated by an organisation that knows what it owns and responds quickly when something changes.",
      },
      {
        type: "p",
        text: "Zero trust is a direction, not a purchase. For a mid-market enterprise, the pragmatic path is to fix identity, exposure and response first — then invest in segmentation and advanced detection as the foundation matures.",
      },
    ],
  },
];

export const articlesBySlug = Object.fromEntries(
  articles.map((article) => [article.slug, article]),
) as Record<string, Article>;

export const getArticle = (slug: string) => articlesBySlug[slug];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
