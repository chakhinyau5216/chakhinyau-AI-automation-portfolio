import { motion } from "framer-motion";
import {
  MessageCircle,
  Bot,
  ShoppingBag,
  Shield,
  Users,
  Radio,
  BarChart3,
  FileText,
  Workflow,
  Briefcase,
  Mail,
  MessageSquare,
} from "lucide-react";

const workAreas = [
  {
    title: "Document & knowledge AI",
    icon: FileText,
    description: "Turn PDFs, wikis, and tickets into searchable, answerable systems — not only chat apps.",
    details: [
      "RAG over Confluence, Notion, or file shares with access control",
      "Invoice / form extraction into validated JSON or sheets",
      "Chunking, re-embedding on doc change, and eval questions",
    ],
  },
  {
    title: "Workflow orchestration",
    icon: Workflow,
    description: "n8n, Make, Zapier — multi-step flows with error branches and observability.",
    details: [
      "CRM ↔ ERP ↔ sheets with mapping and replay from failure",
      "Scheduled jobs, webhooks, and human approval steps",
      "Credential rotation and execution logs for audits",
    ],
  },
  {
    title: "CRM, sheets & reporting",
    icon: Briefcase,
    description: "Sales and ops automation: enrichment, scoring, and AI-filled columns.",
    details: [
      "Lead enrichment, ICP scoring, dedupe and merge suggestions",
      "Google Sheets / Airtable batch AI columns with rate limits",
      "Rollups to BI or executive email digests",
    ],
  },
  {
    title: "Support & email automation",
    icon: Mail,
    description: "Zendesk, Intercom, or plain IMAP — triage, summaries, and suggested replies.",
    details: [
      "Intent and priority classification with human-in-the-loop send",
      "Thread summaries for handoffs between tiers",
      "Macro suggestion from historically resolved tickets",
    ],
  },
  {
    title: "Slack & Microsoft Teams",
    icon: MessageSquare,
    description: "Internal copilots and ops bots — different constraints from consumer social.",
    details: [
      "Slash commands, modals, and thread-aware answers",
      "Digest bots for incidents, KPIs, or standups",
      "Enterprise SSO patterns where required",
    ],
  },
  {
    title: "Telegram bots",
    icon: MessageCircle,
    description: "Support, memberships, alerts, and community tools on Bot API or client libraries.",
    details: [
      "Commands, inline keyboards, topics, and admin workflows",
      "Payments, gated groups, and expiring invite links",
      "Broadcasts, RSS/alert relays, and anti-abuse rate limits",
    ],
  },
  {
    title: "WhatsApp Business automation",
    icon: MessageCircle,
    description: "Cloud API or BSP: templates, sessions, and transactional flows that stay compliant.",
    details: [
      "Opt-in, template catalog, and interactive list/button messages",
      "Booking, order status, and CSAT flows with handoff to agents",
      "Throttled broadcasts, tags, and delivery/read analytics",
    ],
  },
  {
    title: "Instagram Messaging",
    icon: Users,
    description: "DM automation and lead capture within Meta policies and messaging windows.",
    details: [
      "Comment-to-DM, story triggers, and keyword icebreakers",
      "Graph API webhooks and CRM handoff on qualified leads",
      "Cooldowns, fraud heuristics, and moderator review queues",
    ],
  },
  {
    title: "Discord servers",
    icon: Radio,
    description: "Moderation, tickets, games, and announcements for communities and launches.",
    details: [
      "Slash commands, buttons, mod logs, and auto-mod ladders",
      "Tickets, transcripts, XP/economy, and voice/music bots",
      "Role gates, welcome flows, and event RSVP + reminders",
    ],
  },
  {
    title: "Facebook Messenger",
    icon: MessageCircle,
    description: "Customer journeys on the Messenger Platform with inbox handover when needed.",
    details: [
      "Persistent menu, quick replies, and structured messages",
      "Handover to Page inbox; analytics on automation vs human",
      "Multilingual scripted paths and attachment payloads",
    ],
  },
  {
    title: "LLM across channels",
    icon: Bot,
    description: "Same safety patterns whether the surface is WhatsApp, Slack, or a private API.",
    details: [
      "RAG with citations, tool calls to CRM or internal APIs",
      "Redaction, allowlists, and explicit human escalation",
      "Custom GPT / assistant actions with auth and rate limits",
    ],
  },
  {
    title: "Commerce & growth hooks",
    icon: ShoppingBag,
    description: "Catalog, cart hints, and coupons that close the loop in the thread.",
    details: [
      "WhatsApp catalog sync and pay-link handoff",
      "Telegram order status and broadcast promos",
      "Coupon codes and one-time links from Instagram DMs",
    ],
  },
  {
    title: "Reliability & compliance",
    icon: Shield,
    description: "Production habits for any automation stack.",
    details: [
      "Idempotent webhooks, DLQs, and structured logging",
      "Secrets per environment; least-privilege tokens",
      "Runbooks for provider outages and token rotation",
    ],
  },
  {
    title: "Analytics & iteration",
    icon: BarChart3,
    description: "Measure automation quality and business impact.",
    details: [
      "Event schemas for funnel and deflection dashboards",
      "A/B on prompts or routing with safe rollout",
      "Weekly rollups to Sheets or BI for stakeholders",
    ],
  },
];

const WhatICanWorkOnSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-16"
    >
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md py-4 mb-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-gradient"
        >
          What I Can Work On
        </motion.h2>
        <p className="text-sm text-muted-foreground mt-1 max-w-xl mx-auto px-2">
          Full-scope AI automation: documents, workflows, CRM, email, Slack/Teams, and social messengers — not social-only.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workAreas.map((area, index) => (
          <motion.article
            key={area.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            whileHover={{
              y: -3,
              boxShadow: "0 0 28px hsl(141 73% 42% / 0.09)",
              borderColor: "hsl(141, 73%, 42%, 0.35)",
            }}
            className="rounded-xl p-5 border border-border stripe-bg-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <area.icon className="w-4.5 h-4.5 text-primary" />
              </div>
              <h3 className="text-sm font-bold text-foreground">{area.title}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {area.description}
            </p>
            <ul className="mt-3 space-y-1.5">
              {area.details.map((detail) => (
                <li key={detail} className="text-xs text-muted-foreground leading-relaxed">
                  - {detail}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};

export default WhatICanWorkOnSection;
