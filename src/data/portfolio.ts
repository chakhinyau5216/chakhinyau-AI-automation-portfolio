export interface AppItem {
  /** Stable key for lists and React */
  id: string;
  name: string;
  category: string;
  /** Year the build shipped (portfolio timeline from 2020 onward). */
  madeYear: number;
  /** Optional; when set, Play Store icon URL is used as fallback when there are no screenshots */
  playStoreId?: string;
  tech?: string;
  /** Short technical summary for work history cards */
  technicalNote?: string;
  skills: string[];
  screenshots?: string[];
}

/**
 * 25 total: 6 WhatsApp + 10 other social + 3 HubSpot/CRM + 6 other non-social.
 * Non-social = 9 (HubSpot ×2 + CRM ×1 + 6 automation).
 */

const whatsappWorkHistory: AppItem[] = [
  {
    id: "wa-covid19-info",
    name: "WhatsApp COVID-19 info & screening assistant",
    category: "WhatsApp",
    madeYear: 2022,
    tech: "WhatsApp Cloud API / BSP · Node",
    technicalNote:
      "2021–2022 engagement: symptom questionnaire with branch logic, links to official testing and isolation guidance (no diagnosis), multilingual templates, human escalation to hotline numbers; audit log for outbound advisories.",
    skills: ["Flows", "Templates", "i18n", "Triage logic", "Escalation", "Compliance"],
  },
  {
    id: "wa-booking-flow",
    name: "WhatsApp appointment booking bot",
    category: "WhatsApp",
    madeYear: 2025,
    tech: "WhatsApp Cloud API · Node",
    technicalNote:
      "Templates, interactive lists for slots, calendar sync, reminders with quiet hours.",
    skills: ["Cloud API", "Templates", "Lists", "Calendar"],
    screenshots: ["wa-booking-flow-1"],
  },
  {
    id: "wa-catalog-cart",
    name: "WhatsApp product catalog & cart handoff",
    category: "WhatsApp",
    madeYear: 2025,
    tech: "Cloud API · Stripe",
    technicalNote:
      "Synced catalog messages, cart summaries, pay links, post-checkout order status pushes.",
    skills: ["Catalog", "Stripe", "Order status"],
    screenshots: ["wa-catalog-cart-1"],
  },
  {
    id: "wa-broadcast-segment",
    name: "WhatsApp segmented broadcast manager",
    category: "WhatsApp",
    madeYear: 2022,
    tech: "Cloud API · BullMQ",
    technicalNote:
      "Audience tags from CRM, throttled queues, multilingual templates, delivery/read dashboards.",
    skills: ["Segmentation", "BullMQ", "Throttling", "Templates"],
  },
  {
    id: "wa-llm-sales-qual",
    name: "WhatsApp AI lead qualifier (LLM + buttons)",
    category: "WhatsApp",
    madeYear: 2025,
    tech: "Cloud API · OpenAI",
    technicalNote:
      "ICP flow, LLM thread summary to CRM, human takeover on sensitive topics.",
    skills: ["LLM", "ICP", "CRM", "Handoff"],
  },
  {
    id: "wa-faq-multilang",
    name: "WhatsApp multilingual FAQ & routing",
    category: "WhatsApp",
    madeYear: 2024,
    tech: "Cloud API · Node",
    technicalNote:
      "Locale templates, button menus to departments, session follow-ups inside policy windows, handoff to agents.",
    skills: ["Templates", "i18n", "Buttons", "Routing", "Handoff"],
  },
];

/** First row: three 2025 WhatsApp builds (not the COVID-era assistant, which is dated 2021–2022 on-card). */
const FIRST_ROW_WHATSAPP_IDS: readonly string[] = ["wa-booking-flow", "wa-catalog-cart", "wa-llm-sales-qual"];

const otherSocialWorkHistory: AppItem[] = [
  {
    id: "tg-llm-support",
    name: "Telegram bilingual support copilot",
    category: "Telegram",
    madeYear: 2024,
    tech: "Python · aiogram · OpenAI",
    technicalNote:
      "Topic threads per ticket, RAG over FAQ Markdown, rate limits, staff /handoff to live agents.",
    skills: ["aiogram", "RAG", "Threads", "Handoff", "i18n"],
  },
  {
    id: "tg-signal-relay",
    name: "Telegram channel alert relay",
    category: "Telegram",
    madeYear: 2020,
    tech: "Python · Telethon · Redis",
    technicalNote:
      "Filtered forwards, dedupe in Redis, admin controls, failover workers on API reconnect.",
    skills: ["Telethon", "Redis", "Dedupe", "Workers"],
  },
  {
    id: "tg-bridge-notify",
    name: "Telegram ↔ web app notify bridge",
    category: "Telegram",
    madeYear: 2023,
    tech: "FastAPI · WebSocket · Bot API",
    technicalNote:
      "Deep-link login, SaaS order alerts to DM, HMAC callbacks to mobile web.",
    skills: ["Deep links", "FastAPI", "HMAC", "WebSocket"],
  },
  {
    id: "dc-mod-audit",
    name: "Discord moderation & audit log bot",
    category: "Discord",
    madeYear: 2021,
    tech: "discord.js v14",
    technicalNote:
      "Auto-mod, strike ladder, mod-log exports, role-gated slash commands.",
    skills: ["discord.js", "Auto-mod", "Audit", "Slash cmds"],
  },
  {
    id: "dc-welcome-tickets",
    name: "Discord welcome & private ticket bot",
    category: "Discord",
    madeYear: 2022,
    tech: "discord.js · SQLite",
    technicalNote:
      "Tickets with transcripts, role mentions, canned replies.",
    skills: ["Tickets", "Transcripts", "SQLite"],
  },
  {
    id: "dc-leveling-econ",
    name: "Discord XP leveling & virtual economy",
    category: "Discord",
    madeYear: 2023,
    tech: "discord.py · PostgreSQL",
    technicalNote:
      "XP curves, shop commands, seasonal leaderboards, wallet backups.",
    skills: ["discord.py", "PostgreSQL", "Economy"],
  },
  {
    id: "ig-dm-leads",
    name: "Instagram DM lead capture bot",
    category: "Instagram",
    madeYear: 2024,
    tech: "Meta Graph API · Node",
    technicalNote:
      "Comment → DM within policy, CRM webhook, 24h session handling.",
    skills: ["Graph API", "DM", "CRM", "Session window"],
  },
  {
    id: "ig-subscriber-gate",
    name: "Instagram subscriber & paid access DM gate",
    category: "Instagram",
    madeYear: 2021,
    tech: "Meta Graph API · webhooks",
    technicalNote:
      "Payment or subscription webhook unlocks scripted DM sequences and story mention alerts; revoke access on churn; aligns with Meta messaging policies for business accounts.",
    skills: ["Webhooks", "DM automation", "Payments", "Churn revoke", "Policies"],
  },
  {
    id: "ig-story-polls",
    name: "Instagram story polls & Q&A rollup bot",
    category: "Instagram",
    madeYear: 2022,
    tech: "Graph API · Instagram Insights",
    technicalNote:
      "Webhook-backed capture of story interactions, export poll and question sticker results to Sheets, weekly digest to creators; rate limits and paging on insights endpoints.",
    skills: ["Story stickers", "Insights API", "Sheets export", "Paging", "Digests"],
  },
  {
    id: "fb-messenger-faq",
    name: "Facebook Messenger FAQ & handover",
    category: "Messenger",
    madeYear: 2020,
    tech: "Send API · Node",
    technicalNote:
      "Persistent menu, quick replies, inbox handover, multilingual intents.",
    skills: ["Send API", "Handover", "Quick replies", "i18n"],
    screenshots: ["fb-messenger-faq-1"],
  },
];

/** Two HubSpot-focused + one CRM ops (non-messenger). */
const hubspotCrmWorkHistory: AppItem[] = [
  {
    id: "hs-deal-ai-playbooks",
    name: "HubSpot Sales Hub — AI deal notes & stage playbooks",
    category: "HubSpot",
    madeYear: 2023,
    tech: "HubSpot API · OpenAI · workflows",
    technicalNote:
      "LLM summaries on call notes pushed to deals, next-step nudges from playbook snippets, workflow enrollment from AI-predicted stage risk; audit fields for rep edits.",
    skills: ["Deals API", "Workflows", "LLM", "Playbooks", "Audit"],
  },
  {
    id: "hs-marketing-ai-segments",
    name: "HubSpot Marketing Hub — AI list hygiene & send scoring",
    category: "HubSpot",
    madeYear: 2024,
    tech: "HubSpot · OpenAI · lists",
    technicalNote:
      "Embedding-based duplicate contact detection, ICP tagging into custom properties, quiet-send scoring from engagement history; respects subscription types and GDPR-style opt-outs.",
    skills: ["Lists", "Custom props", "Embeddings", "ICP", "Compliance"],
  },
  {
    id: "crm-lead-enrich-pipeline",
    name: "CRM lead enrichment & scoring pipeline (HubSpot-native)",
    category: "CRM / sales ops",
    madeYear: 2023,
    tech: "Make · HubSpot · OpenAI",
    technicalNote:
      "Domain enrichment, LLM rep briefs on new MQLs, score rules from ICP matrix, normalized email dedupe and merge suggestions before sync to downstream tools.",
    skills: ["HubSpot", "Enrichment", "Scoring", "Dedupe", "MQL"],
  },
];

/** Six non-social AI automation tasks (excluding the 3 HubSpot/CRM row above). */
const otherAutomationWorkHistory: AppItem[] = [
  {
    id: "rag-confluence-slack",
    name: "Internal RAG assistant (Confluence + Slack)",
    category: "Knowledge / RAG",
    madeYear: 2024,
    tech: "Python · LangChain · Slack Bolt",
    technicalNote:
      "Wiki sync, hybrid retrieval, slash answers with citations, ACL on spaces.",
    skills: ["RAG", "Slack Bolt", "Sync", "ACL", "Citations"],
  },
  {
    id: "email-triage-llm",
    name: "Inbound email classification & routing",
    category: "Email automation",
    madeYear: 2023,
    tech: "Python · SES / Gmail · LLM",
    technicalNote:
      "Intent and urgency labels, draft suggestions, message-id idempotency, PII quarantine.",
    skills: ["Classification", "Drafts", "Idempotency", "PII"],
  },
  {
    id: "pdf-invoice-extract",
    name: "PDF invoice → structured rows (AI extraction)",
    category: "Document AI",
    madeYear: 2024,
    tech: "Python · FastAPI · vision + LLM",
    technicalNote:
      "Schema validation, human review queue, CSV to accounting, webhook ack.",
    skills: ["Extraction", "Schema", "Review UI", "CSV"],
  },
  {
    id: "n8n-ops-pipeline",
    name: "n8n multi-branch ops automation (non-CRM core)",
    category: "Workflow orchestration",
    madeYear: 2022,
    tech: "n8n · REST · OAuth",
    technicalNote:
      "Finance and ops endpoints with error branches, replay-from-node, execution logs to Loki; idempotent webhooks for vendor invoices and internal approvals.",
    skills: ["n8n", "OAuth", "Replay", "Logging", "Approvals"],
  },
  {
    id: "zendesk-copilot",
    name: "Zendesk ticket summarizer & macro suggester",
    category: "Support automation",
    madeYear: 2024,
    tech: "Python · Zendesk API · LLM",
    technicalNote:
      "Handoff summaries, macro ranking from history, no auto-send without agent.",
    skills: ["Zendesk", "Summaries", "Human-in-loop"],
    screenshots: ["zendesk-copilot-1"],
  },
  {
    id: "github-pr-assistant",
    name: "GitHub PR summary & reviewer hints",
    category: "Developer tooling",
    madeYear: 2025,
    tech: "GitHub App · OpenAI",
    technicalNote:
      "Diff summary, CODEOWNERS risk hints, collapsible comments, never auto-merge.",
    skills: ["GitHub App", "Diff", "CODEOWNERS", "Review"],
  },
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleDeterministic<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  const rand = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildWorkHistoryProducts(): AppItem[] {
  const firstRow = FIRST_ROW_WHATSAPP_IDS.map((id) => {
    const item = whatsappWorkHistory.find((w) => w.id === id);
    if (!item) throw new Error(`Missing WhatsApp item for first row: ${id}`);
    return item;
  });

  const restWhatsapp = whatsappWorkHistory.filter((w) => !FIRST_ROW_WHATSAPP_IDS.includes(w.id));
  const restPool: AppItem[] = [
    ...restWhatsapp,
    ...otherSocialWorkHistory,
    ...hubspotCrmWorkHistory,
    ...otherAutomationWorkHistory,
  ];

  return [...firstRow, ...shuffleDeterministic(restPool, 0x504f5254)];
}

/** Work History: row 1 = 3 WhatsApp (2025 booking, catalog, LLM qualifier); remaining cards shuffled (stable seed). */
export const workHistoryProducts: AppItem[] = buildWorkHistoryProducts();

const SOCIAL_PLATFORM_CATEGORIES = new Set(["Telegram", "WhatsApp", "Instagram", "Discord", "Messenger"]);

export const workHistorySocialCount = workHistoryProducts.filter((p) =>
  SOCIAL_PLATFORM_CATEGORIES.has(p.category),
).length;

export const workHistoryOtherCount = workHistoryProducts.length - workHistorySocialCount;

export const workHistoryWhatsAppCount = workHistoryProducts.filter((p) => p.category === "WhatsApp").length;

const workHistoryTotal = workHistoryProducts.length;

export const profile = {
  name: "Chak Hin Yau",
  title: "AI Automation Developer",
  location: "Hong Kong",
  university: "The Chinese University of Hong Kong (CUHK)",
  languages: ["English", "中文", "日本語"],
  headline:
    "AI automation end to end — social bots, documents, workflows, and backends.",
  subheadline:
    "Seven years shipping LLM and classic automation: Telegram, WhatsApp, Discord, Instagram, Messenger, plus RAG, email/ticket triage, n8n/Make, CRM, and document pipelines. CUHK alumnus, Hong Kong.",
  bio: "Trilingual engineer combining messenger platforms (Telegram, WhatsApp, Instagram, Discord, Messenger) with broader AI automation: knowledge bases, PDF/email extraction, orchestration tools, support and sales ops, and reliable integrations with logging and human handoff.",
  certifications: [
    "DeepLearning.AI — LangChain for LLM Application Development",
    "Microsoft Certified: Azure AI Fundamentals (AI-900)",
  ],
  totalYears: 7,
  totalApps: 50,
  workHistoryAppsCount: workHistoryTotal,
};
