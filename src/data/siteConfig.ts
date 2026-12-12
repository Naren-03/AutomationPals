export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilitySummary: string;
  iconKey: 'bot' | 'phoneCall' | 'workflow' | 'headset' | 'fileText' | 'sparkles';
  featured?: boolean;
}

export type SolutionCategory = 'All' | 'Customer & Sales' | 'Operations & Data';

export interface SolutionIncludeItem {
  title: string;
  detail: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  category: Exclude<SolutionCategory, 'All'>;
  description: string;
  iconKey: 'userPlus' | 'phoneCall' | 'messageCircle' | 'share2' | 'fileSearch' | 'mail';
  pitchLine: string;
  overview: string;
  exampleFlow: {
    trigger: string;
    agentAction: string;
    connectedTools: string;
    output: string;
  };
  included: SolutionIncludeItem[];
  bestFor: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  role: string;
  iconKey:
    | 'workflow'
    | 'code'
    | 'cpu'
    | 'audioLines'
    | 'mic'
    | 'phone'
    | 'phoneCall'
    | 'network'
    | 'webhook'
    | 'mail'
    | 'database'
    | 'layers';
}

export interface HeroNodeItem {
  id: string;
  label: string;
  kind: string;
  summary: string;
  tools: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  imageUrl: string;
  background: string;
  focus: string;
}

/**
 * Central site configuration.
 * Edit branding, contact placeholders, links, and copy in this single file.
 */
export const siteConfig = {
  brand: {
    name: 'AutomationPals',
    logoUrl: '/assets/aistudio/IMG-20261207-WA0005_b358dce6.jpg',
    shortDescription:
      'An AI automation startup building practical AI agents and n8n workflows that help growing businesses work smarter.',
    copyrightYear: new Date().getFullYear(),
  },
  navigation: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Services', href: '#services' },
      { label: 'Solutions', href: '#solutions' },
      { label: 'How We Work', href: '#how-we-work' },
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ] satisfies NavLinkItem[],
    ctaLabel: "Let's Talk",
    ctaHref: '#contact',
  },
  hero: {
    kicker: 'AI Agents & n8n Workflow Studio',
    headline: 'Work Smarter. Automate Better. Build with AI.',
    description:
      'We build intelligent AI agents and automation workflows that help businesses eliminate repetitive work, connect their tools and focus on what matters most.',
    primaryCta: "Let's Build Something",
    secondaryCta: 'Explore Our Solutions',
    nodes: [
      {
        id: 'trigger',
        label: 'Incoming Event',
        kind: 'Webhook & Inbox Trigger',
        summary: 'Captures form submissions, incoming emails, or scheduled operational checks automatically in n8n.',
        tools: 'Webhooks · Google Workspace · Forms',
      },
      {
        id: 'agent',
        label: 'AI Reasoning Agent',
        kind: 'Decision & Extraction',
        summary: 'Interprets context, qualifies requests, extracts structured fields, and chooses the next workflow branch.',
        tools: 'OpenAI / Gemini · Python · Structured JSON',
      },
      {
        id: 'router',
        label: 'n8n Orchestrator',
        kind: 'Workflow Routing',
        summary: 'Coordinates API calls, handles retries, validates payloads, and enforces human-in-the-loop approvals.',
        tools: 'n8n · REST APIs · Conditional Logic',
      },
      {
        id: 'actions',
        label: 'Connected Apps',
        kind: 'Automated Execution',
        summary: 'Updates records, drafts responses, schedules calendar slots, and logs outcomes across your existing stack.',
        tools: 'CRM · Calendar · Databases · Email',
      },
    ] satisfies HeroNodeItem[],
  },
  services: {
    sectionTitle: 'What We Do',
    sectionSubtitle:
      'Practical automation systems built around n8n as our primary workflow orchestration platform—connecting AI reasoning directly to the tools your team relies on every day.',
    platformNote:
      'Built primarily on n8n for transparent, modular workflows you can inspect, maintain, and extend as your business grows.',
    items: [
      {
        id: 'ai-agent-development',
        number: '01',
        title: 'AI Agent Development',
        description:
          'Build intelligent agents that understand tasks, process information and execute actions.',
        capabilitySummary: 'Tool-calling logic · Structured outputs · Guardrails',
        iconKey: 'bot',
        featured: true,
      },
      {
        id: 'ai-voice-agent-24-7',
        number: '02',
        title: 'AI Voice Agent 24/7',
        description:
          'Deploy round-the-clock AI voice agents that answer calls, qualify inquiries, and handle routing automatically.',
        capabilitySummary: '24/7 inbound calls · Qualification · Live booking',
        iconKey: 'phoneCall',
        featured: true,
      },
      {
        id: 'business-process-automation',
        number: '03',
        title: 'Business Process Automation',
        description:
          'Automate repetitive business operations and manual workflows across your tools.',
        capabilitySummary: 'n8n orchestration · Error handling · Scheduled runs',
        iconKey: 'workflow',
      },
      {
        id: 'ai-customer-support',
        number: '04',
        title: 'AI Customer Support',
        description:
          'Build AI-powered assistants to handle customer queries and support workflows.',
        capabilitySummary: 'Knowledge grounding · Smart routing · Draft replies',
        iconKey: 'headset',
      },
      {
        id: 'data-document-automation',
        number: '05',
        title: 'Data & Document Automation',
        description:
          'Extract, process, organize and manage information automatically.',
        capabilitySummary: 'Invoices & PDFs · Validation · Clean storage',
        iconKey: 'fileText',
      },
      {
        id: 'custom-ai-solutions',
        number: '06',
        title: 'Custom AI Solutions',
        description:
          'Build automation solutions based on specific business requirements.',
        capabilitySummary: 'Tailored architecture · Python scripts · API glue',
        iconKey: 'sparkles',
      },
    ] satisfies ServiceItem[],
  },
  solutions: {
    sectionTitle: 'Example Solutions & Use Cases',
    sectionSubtitle:
      'Explore practical examples of what our AI agents and n8n workflows can be configured to handle for your team. Select any example to inspect how the workflow operates.',
    categories: ['All', 'Customer & Sales', 'Operations & Data'] satisfies SolutionCategory[],
    items: [
      {
        id: 'lead-generation',
        title: 'Lead Generation',
        category: 'Customer & Sales',
        description:
          'Call ad and website leads within 45 seconds, qualify requirements in English or Hinglish, and book appointments 24/7.',
        iconKey: 'userPlus',
        pitchLine:
          '24/7 AI Voice Lead Qualification & Appointment Booking — Stop losing high-intent ad leads to slow callbacks.',
        overview:
          "When a prospect fills out your ad or website form, every minute of delay drops conversion rates. Our AI Voice Receptionist calls your leads within 45 seconds, qualifies their exact requirements in natural English or Hinglish tailored to your business, and books confirmed appointments directly onto your sales team's calendar—24/7, including nights and weekends.",
        exampleFlow: {
          trigger: 'New inquiry submitted via Meta Ad, Google Form, or website lead form',
          agentAction:
            'Dials within 45 seconds in fluent English or Hinglish, qualifying requirements, budget, and timeline',
          connectedTools: 'Voice AI · n8n · Google Calendar · Google Sheets / CRM',
          output:
            'Confirmed appointment on Google Calendar, instant email confirmation, and call summary synced to CRM',
        },
        included: [
          {
            title: 'Instant Under-45-Second Callbacks',
            detail:
              'Automatically dials every new inquiry the moment they submit a Meta Ad, Google Form, or website lead form.',
          },
          {
            title: 'Natural Bilingual Conversations',
            detail:
              "Speaks fluent English and Hinglish, adapting dynamically to your business's qualification criteria, budget, and timeline.",
          },
          {
            title: 'Automated Calendar & Email Booking',
            detail:
              'Checks availability, schedules consultations or demos directly on Google Calendar, and sends instant email confirmations.',
          },
          {
            title: 'Real-Time CRM Sync',
            detail:
              'Logs structured call summaries, qualification status, budget, and full transcripts straight into your Google Sheets or CRM.',
          },
        ],
        bestFor:
          'Digital marketing agencies, clinics, SaaS teams, and high-ticket service businesses looking to turn more ad clicks into booked appointments without hiring extra telecallers.',
      },
      {
        id: 'real-estate-voice-agent',
        title: 'AI Voice Agent for Real Estate Business',
        category: 'Customer & Sales',
        description:
          'Call property inquiries within 45 seconds, qualify buyer budget and preferences in English or Hinglish, and book site visits 24/7.',
        iconKey: 'phoneCall',
        pitchLine:
          '24/7 Real Estate AI Voice Qualification & Site-Visit Booking — Convert high-intent property leads before competitors call back.',
        overview:
          "Built specifically for property inquiries where response speed decides who books the site visit. When a buyer or tenant submits your ad or portal form, our AI Voice Receptionist calls within 45 seconds, qualifies project interest, location, budget, and timeline in natural English or Hinglish, and schedules confirmed site visits onto your sales team's calendar—24/7.",
        exampleFlow: {
          trigger: 'Buyer or tenant submits a Meta Ad, property listing, Google Form, or website inquiry',
          agentAction:
            'Calls within 45 seconds in English or Hinglish to qualify unit type, location, budget, and move-in timeline',
          connectedTools: 'Voice AI · n8n · Google Calendar · Real Estate CRM / Sheets',
          output:
            'Confirmed property site visit on Google Calendar, email confirmation sent, and buyer transcript synced to CRM',
        },
        included: [
          {
            title: 'Instant Under-45-Second Callbacks',
            detail:
              'Automatically dials every new property lead the moment they submit a Meta Ad, Google Form, or listing inquiry.',
          },
          {
            title: 'Natural Bilingual Conversations',
            detail:
              "Speaks fluent English and Hinglish, adapting dynamically to each buyer's configuration preferences, budget, and possession timeline.",
          },
          {
            title: 'Automated Site-Visit & Email Booking',
            detail:
              'Checks advisor availability, books site visits directly on Google Calendar, and sends instant email confirmations.',
          },
          {
            title: 'Real-Time CRM Sync',
            detail:
              'Logs structured buyer summaries, qualification status, budget range, and full transcripts straight into Google Sheets or your CRM.',
          },
        ],
        bestFor:
          'Real estate developers, channel partners, and property brokerages looking to turn more ad clicks into booked site visits without hiring extra telecallers.',
      },
      {
        id: 'whatsapp-lead-qualification',
        title: 'WhatsApp Lead Qualification & Follow-Up',
        category: 'Customer & Sales',
        description:
          'Engage WhatsApp inquiries instantly, qualify intent, and run automated follow-ups.',
        iconKey: 'messageCircle',
        pitchLine:
          'Instant WhatsApp Lead Qualification — Keep prospects engaged in chat without manual follow-up delays.',
        overview:
          'Connects your WhatsApp Business inbox with n8n and an AI agent so every inbound message gets an immediate, helpful response. The agent gathers key requirements, answers common questions, and triggers automated reminders for unbooked leads.',
        exampleFlow: {
          trigger: 'Prospect sends an inbound WhatsApp message from an ad or website link',
          agentAction: 'Replies conversationally, asks qualifying questions, and schedules reminders',
          connectedTools: 'WhatsApp API · n8n · OpenAI / Gemini · CRM',
          output: 'Qualified prospect synced to sales pipeline with automated follow-up sequence',
        },
        included: [
          {
            title: 'Instant First Response',
            detail: 'Greets every incoming WhatsApp inquiry in seconds across weekdays, nights, and weekends.',
          },
          {
            title: 'Guided Requirement Capture',
            detail: 'Collects service interest, budget, and timeline naturally without rigid button trees.',
          },
          {
            title: 'Automated Follow-Up Sequences',
            detail: 'Sends timed check-ins if a lead pauses mid-conversation or has not booked yet.',
          },
          {
            title: 'Clean Pipeline Handoff',
            detail: 'Pushes qualified contacts and chat summaries into your CRM or Google Sheets for human closing.',
          },
        ],
        bestFor:
          'Service businesses, clinics, education providers, and sales teams receiving steady inbound leads over WhatsApp.',
      },
      {
        id: 'social-media-post-automation',
        title: 'Social Media Post Automation',
        category: 'Operations & Data',
        description:
          'Draft platform-ready posts, format captions and visuals, and schedule publishing.',
        iconKey: 'share2',
        pitchLine:
          'Consistent Multi-Channel Publishing — Turn raw ideas or links into scheduled posts automatically.',
        overview:
          'Streamlines content creation inside n8n by converting topic notes, blog links, or product updates into platform-specific drafts, routing them for quick team approval, and publishing on schedule.',
        exampleFlow: {
          trigger: 'Scheduled content slot or new topic brief added to your content sheet',
          agentAction: 'Generates tailored copy per platform, applies brand tone, and queues assets',
          connectedTools: 'n8n · OpenAI / Gemini · Google Sheets · Social APIs',
          output: 'Review-ready posts queued or automatically published on schedule',
        },
        included: [
          {
            title: 'Topic-to-Draft Generation',
            detail: 'Converts short notes, articles, or product updates into tailored LinkedIn, Instagram, and X drafts.',
          },
          {
            title: 'Brand Voice Consistency',
            detail: 'Applies your tone guidelines, formatting rules, and call-to-action structure every run.',
          },
          {
            title: 'Approval-Before-Publish Gate',
            detail: 'Saves drafts to Google Sheets or Slack for one-click review before anything goes live.',
          },
          {
            title: 'Automated Scheduling & Logging',
            detail: 'Publishes approved posts on cadence and tracks status back in your content calendar.',
          },
        ],
        bestFor:
          'Founders, marketing agencies, and lean teams that want steady social visibility without daily manual drafting.',
      },
      {
        id: 'document-processing-agent',
        title: 'Document Processing Agent',
        category: 'Operations & Data',
        description:
          'Extract, validate and organize key information from invoices and documents.',
        iconKey: 'fileSearch',
        pitchLine:
          'Zero-Manual-Entry Document Parsing — Turn PDFs, invoices, and forms into clean structured records.',
        overview:
          'Monitors incoming folders or email attachments, extracts line items, totals, vendor details, and dates accurately, validates missing fields, and writes clean rows directly into your spreadsheet or database.',
        exampleFlow: {
          trigger: 'PDF invoice or vendor document uploaded to Drive or email',
          agentAction: 'Parses line items, totals, dates, and validates required fields',
          connectedTools: 'Google Drive · Python / Vision · Database / Accounting',
          output: 'Structured data row saved and organized into the right folder',
        },
        included: [
          {
            title: 'Automatic File Ingestion',
            detail: 'Watches Google Drive folders or designated email inboxes for incoming PDFs and scans.',
          },
          {
            title: 'Structured Field Extraction',
            detail: 'Captures vendor names, dates, tax amounts, line items, and invoice totals reliably.',
          },
          {
            title: 'Validation & Exception Alerts',
            detail: 'Flags unreadable scans or mismatched totals for quick review before saving.',
          },
          {
            title: 'Organized Filing & Sync',
            detail: 'Renames processed files consistently and syncs structured records to Sheets or databases.',
          },
        ],
        bestFor:
          'Operations, finance, and admin teams handling recurring vendor invoices, receipts, or client onboarding paperwork.',
      },
      {
        id: 'email-assistant',
        title: 'Email Assistant',
        category: 'Operations & Data',
        description:
          'Read, categorize and draft context-aware responses to incoming emails.',
        iconKey: 'mail',
        pitchLine:
          'Faster Inbox Triage & Draft Replies — Keep client and support threads organized without inbox overload.',
        overview:
          'Reads incoming messages in your shared or personal Google Workspace inbox, labels intent and urgency, pulls relevant context from your docs, and prepares clean draft replies ready for a human to review and send.',
        exampleFlow: {
          trigger: 'Incoming message arrives in shared team inbox',
          agentAction: 'Classifies urgency and topic, then drafts a context-aware reply',
          connectedTools: 'Google Workspace · n8n · LLM Reasoning',
          output: 'Labeled thread with review-ready draft waiting in inbox',
        },
        included: [
          {
            title: 'Automatic Intent Categorization',
            detail: 'Tags incoming emails by topic, priority, and department as soon as they arrive.',
          },
          {
            title: 'Context-Grounded Drafts',
            detail: 'Writes clear, accurate reply drafts using your FAQ, pricing sheet, or internal guidelines.',
          },
          {
            title: 'Human-in-the-Loop Safety',
            detail: 'Saves drafts directly in Gmail for team review instead of sending unverified replies blindly.',
          },
          {
            title: 'Task & Escalation Routing',
            detail: 'Forwards urgent client or billing requests to the right owner with a concise summary.',
          },
        ],
        bestFor:
          'Founders, customer operations teams, and small businesses managing high-volume shared inboxes.',
      },
    ] satisfies SolutionItem[],
  },
  howWeWork: {
    sectionTitle: 'How We Work',
    sectionSubtitle:
      'A clear, structured process from discovering manual bottlenecks to running and maintaining reliable workflows in production.',
    steps: [
      {
        number: '01',
        title: 'Understand',
        description: 'Understand the business problem and identify automation opportunities.',
        deliverable: 'Process audit & scope',
      },
      {
        number: '02',
        title: 'Design',
        description: 'Plan the agent architecture and workflow.',
        deliverable: 'System & prompt blueprint',
      },
      {
        number: '03',
        title: 'Build',
        description: 'Develop and integrate AI agents using n8n and relevant APIs.',
        deliverable: 'Tested n8n workflows',
      },
      {
        number: '04',
        title: 'Optimize & Maintain',
        description:
          'Test, monitor, and maintain your agents after handover—manage them in-house, or let us handle ongoing updates and all tool subscriptions.',
        deliverable: 'Self-managed handover or full care',
      },
    ] satisfies ProcessStepItem[],
  },
  techStack: {
    sectionTitle: 'Technology Stack',
    sectionSubtitle:
      'We combine proven workflow orchestration, voice AI & cloud telephony, modern language models, and clean API integrations.',
    items: [
      {
        id: 'n8n',
        name: 'n8n',
        role: 'Primary workflow orchestration & visual automation engine',
        iconKey: 'workflow',
      },
      {
        id: 'python',
        name: 'Python',
        role: 'Custom data processing, document parsing & scripting',
        iconKey: 'code',
      },
      {
        id: 'openai-gemini',
        name: 'OpenAI / Gemini',
        role: 'Reasoning, classification, drafting & structured extraction',
        iconKey: 'cpu',
      },
      {
        id: 'elevenlabs',
        name: 'ElevenLabs',
        role: 'Natural multilingual speech synthesis for realistic AI voice agents',
        iconKey: 'audioLines',
      },
      {
        id: 'bolna',
        name: 'Bolna',
        role: 'Low-latency conversational voice AI orchestration in English & Hinglish',
        iconKey: 'mic',
      },
      {
        id: 'exotel',
        name: 'Exotel',
        role: 'Cloud telephony, local caller IDs & high-volume call routing',
        iconKey: 'phone',
      },
      {
        id: 'twilio',
        name: 'Twilio',
        role: 'Programmable voice, SIP trunking & global messaging APIs',
        iconKey: 'phoneCall',
      },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        role: 'Direct integration with business software & internal endpoints',
        iconKey: 'network',
      },
      {
        id: 'webhooks',
        name: 'Webhooks',
        role: 'Real-time event triggers across forms, payments & apps',
        iconKey: 'webhook',
      },
      {
        id: 'google-workspace',
        name: 'Google Workspace',
        role: 'Gmail, Drive, Sheets, Docs & Calendar automation',
        iconKey: 'mail',
      },
      {
        id: 'databases',
        name: 'Databases',
        role: 'Structured storage, lookup tables & operational logs',
        iconKey: 'database',
      },
      {
        id: 'third-party-integrations',
        name: 'Third-party application integrations',
        role: 'Connecting CRMs, support desks, chat & billing platforms',
        iconKey: 'layers',
      },
    ] satisfies TechStackItem[],
  },
  about: {
    sectionTitle: 'A Team of AI Experts',
    description:
      'We are an AI-focused automation startup with a clear mission: make intelligent automation accessible and useful for businesses. Combining backend engineering, intelligent AI agents, and n8n workflow orchestration, we turn everyday operational challenges into reliable systems.',
    members: [
      {
        id: 'dhiraj',
        name: 'Dhiraj',
        role: 'Backend & Workflow Automation',
        initials: 'DH',
        imageUrl: '/assets/aistudio/Dhiraj_58ff26ea.png',
        background:
          'Specializes in backend engineering, REST APIs, and structured n8n workflow architecture. Builds reliable pipelines and fault-tolerant system integrations that keep operations running smoothly.',
        focus: 'Backend Systems · n8n · APIs',
      },
      {
        id: 'naren',
        name: 'Naren',
        role: 'Backend & Workflow Automation',
        initials: 'NA',
        imageUrl: '/assets/aistudio/01_91f1cc5f.png',
        background:
          'Focuses on AI agent development, voice automation, and Python-backed orchestration. Connects language models, cloud telephony, and everyday business tools into cohesive automated workflows.',
        focus: 'AI Agents · Voice AI · Python',
      },
      {
        id: 'ketan',
        name: 'Ketan',
        role: 'Backend & Workflow Automation',
        initials: 'KE',
        imageUrl: '/assets/aistudio/IMG-20261208-WA0002_b7393439.jpg',
        background:
          'Works on event-driven webhooks, database synchronization, and third-party tool integrations. Ensures workflows handle real-world edge cases cleanly and scale reliably as teams grow.',
        focus: 'Webhooks · SQL · Integrations',
      },
    ] satisfies TeamMemberItem[],
  },
  contact: {
    sectionTitle: 'Have a Process You Want to Automate?',
    description:
      "Let's discuss your idea and explore how AI agents and automation can help your business.",
    // Replace with your live startup email and WhatsApp-enabled mobile number
    emailPlaceholder: 'automationpals.ai@gmail.com',
    phonePlaceholder: '+91 75300 37623',
    whatsappPrefillMessage:
      "Hi AutomationPals, I'd like to discuss an AI agent or workflow automation project.",
    linkedinUrlPlaceholder: 'https://www.linkedin.com/company/your-company',
    linkedinLabelPlaceholder: 'linkedin.com/company/your-company',
    locationNote: 'Remote-first · Working with startups and growing teams',
  },
} as const;
