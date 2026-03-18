import { db } from "@workspace/db";
import { usersTable, postsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function estimateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

const blogPosts = [
  {
    title: "The Future of Customer Experience: How AI is Reshaping Contact Centers in 2025",
    category: "cx" as const,
    tags: ["AI", "Contact Center", "CX Strategy", "Automation"],
    excerpt: "Artificial intelligence is no longer a futuristic concept in customer service — it's the engine driving the next generation of contact center operations. Discover how leading organizations are leveraging AI to reduce handle times, improve CSAT, and empower agents.",
    content: `The contact center industry is undergoing its most significant transformation in decades. Artificial intelligence — once confined to science fiction and academic papers — is now the backbone of modern customer experience (CX) strategy. In 2025, organizations that fail to embrace AI-driven contact center solutions risk falling behind competitors who are delivering faster, more personalized, and more cost-effective service experiences.

## The AI Revolution in Customer Service

When we talk about AI in the contact center, we're not referring to clunky, script-based chatbots that frustrate customers with their limitations. Today's AI is sophisticated, context-aware, and capable of handling complex interactions that previously required human expertise.

**Conversational AI and Natural Language Processing (NLP)** have advanced to the point where virtual agents can understand customer intent with remarkable accuracy. Platforms like Cisco Webex Contact Center AI, NICE CXone's Enlighten AI, and Genesys Cloud AI are enabling organizations to resolve 40-60% of inquiries without human intervention — and customers are increasingly comfortable with this.

## Real-Time Agent Assistance

Perhaps the most impactful AI application isn't replacing agents — it's supercharging them. Real-time agent assist technology analyzes conversations as they happen, surfacing relevant knowledge base articles, suggesting responses, and even detecting customer sentiment in real time.

Imagine an agent speaking with a frustrated customer about a billing dispute. AI detects the negative sentiment, quietly alerts the agent, and simultaneously pulls up the exact policy documentation and resolution options relevant to the situation. The agent spends less time searching and more time solving.

**Key capabilities driving adoption:**
- Real-time transcription and summarization
- Automated after-call work (ACW) reduction by up to 70%
- Compliance monitoring and coaching triggers
- Sentiment analysis and escalation detection

## Predictive Analytics and Workforce Optimization

AI isn't just transforming customer interactions — it's revolutionizing how contact centers operate behind the scenes. Predictive analytics tools are enabling workforce management teams to forecast contact volumes with unprecedented accuracy, often down to 15-minute intervals.

Genesys Cloud's predictive engagement capabilities, for example, use machine learning to identify customers who are likely to need assistance before they even reach out — enabling proactive engagement that delights customers and reduces inbound volume.

## The Human-AI Partnership

The most successful contact center transformations aren't about replacing humans with machines. They're about creating a seamless partnership where AI handles the routine and repetitive while human agents focus on complex, empathy-intensive interactions that require judgment and emotional intelligence.

Organizations implementing this human-AI partnership model are seeing:
- 25-35% improvement in agent satisfaction scores
- 20-30% reduction in average handle time
- Significant improvements in first contact resolution (FCR)

## Looking Ahead

As we move through 2025, the gap between AI-enabled and traditional contact centers will continue to widen. The question for CX leaders isn't whether to adopt AI — it's how quickly and comprehensively to do so. The organizations winning today are those that started their AI journey 18-24 months ago and are now reaping the compounding benefits of a mature, optimized AI strategy.

The future of customer experience is intelligent, predictive, and deeply personalized. Are you ready?`,
  },
  {
    title: "Cisco Webex Contact Center: A Deep Dive into Enterprise CX Cloud Architecture",
    category: "cx" as const,
    tags: ["Cisco Webex", "Contact Center", "Cloud", "Enterprise"],
    excerpt: "Cisco Webex Contact Center has evolved into a comprehensive cloud-native CX platform. We examine the technical architecture, key differentiators, and real-world deployment considerations for enterprise organizations making the move to cloud contact center.",
    content: `Cisco Webex Contact Center (WxCC) has undergone a remarkable transformation over the past three years. What was once a traditional on-premises telephony platform has become a cloud-native, API-first contact center solution capable of supporting some of the world's largest and most demanding customer service operations.

## Architecture Overview

At its core, Webex Contact Center is built on a microservices architecture hosted on AWS, with regional data residency options supporting global enterprises. The platform separates the media plane from the control plane, enabling exceptional scalability and resilience.

**Key architectural components include:**

- **Webex Control Hub** — The unified administration layer managing users, devices, and contact center configurations
- **Analyzer** — The business intelligence and reporting engine with pre-built dashboards and custom report capabilities
- **Workforce Optimization (WFO)** — Integrated quality management, workforce management, and performance analytics
- **Developer Platform** — A rich API ecosystem enabling deep integrations with CRM, workforce systems, and custom applications

## The Webex Connect Advantage

One of Cisco's most significant competitive differentiators is the Webex Connect platform — an enterprise-grade Customer Journey Platform (CJP) that sits above the contact center layer. Webex Connect enables organizations to design and orchestrate customer journeys across any channel — voice, chat, email, SMS, WhatsApp, and social — using a low-code visual flow builder.

This isn't just multichannel — it's true omnichannel orchestration. A customer can start a conversation via web chat, transition to SMS, and eventually escalate to a voice call with full context preservation throughout. No repeated authentication, no re-explaining the issue.

## AI and Cognitive Capabilities

Cisco has made substantial investments in embedding AI throughout the WxCC platform. Key AI capabilities include:

**Cisco AI Assistant for Contact Center:**
- Real-time call transcription and analysis
- Automated call summaries reducing post-call documentation by up to 80%
- Suggested responses pulled from knowledge bases
- Customer sentiment tracking with real-time alerts

**Webex WFO AI:**
- Automated quality evaluations analyzing 100% of interactions
- Coaching trigger automation based on performance patterns
- Schedule optimization using ML-powered demand forecasting

## Integration Ecosystem

For enterprise organizations, the depth of Webex Contact Center's integration ecosystem is a significant factor. Native integrations include Salesforce, Microsoft Dynamics 365, ServiceNow, SAP, Zendesk, Verint and NICE for extended WFO capabilities.

## The Verdict

Cisco Webex Contact Center is a compelling choice for mid-to-large enterprises, particularly those already invested in the Cisco/Webex collaboration ecosystem. The platform's strengths in AI-powered agent assistance, omnichannel orchestration via Webex Connect, and enterprise-grade security make it a top-tier contender in the cloud contact center market.`,
  },
  {
    title: "NICE CXone: Mastering AI-Powered Customer Experience at Scale",
    category: "cx" as const,
    tags: ["NICE CXone", "AI", "Enlighten AI", "WFO"],
    excerpt: "NICE CXone's Enlighten AI platform represents one of the most mature and comprehensive AI implementations in the contact center industry. We explore how CXone's AI-first approach is delivering measurable business outcomes for enterprise customers.",
    content: `NICE has been on an impressive trajectory over the past several years, methodically transforming CXone from a feature-rich cloud contact center platform into what they now call a "Complete CX Cloud" — a vision of an AI-first, data-driven customer experience ecosystem built on over two decades of contact center intelligence.

## The Enlighten AI Advantage

NICE's most distinctive competitive advantage is Enlighten AI — an AI framework trained on billions of customer interactions across diverse industries. This isn't generic AI; it's purpose-built for customer service contexts, with pre-trained models that understand contact center scenarios without requiring extensive customer data to start delivering value.

**Enlighten AI capabilities span the entire interaction lifecycle:**

### Pre-Interaction
- Predictive behavioral routing — matching customers to the best-fit agent based on historical patterns
- Intelligent self-service optimization — continuously improving IVR and chatbot containment rates
- Proactive engagement — identifying customers with high service needs before they contact

### During Interaction
- Real-time guidance surfacing relevant knowledge and next best actions
- Compliance monitoring with automatic flagging of policy violations
- Live sentiment analysis with supervisor alerts for at-risk interactions

### Post-Interaction
- Automated interaction summaries eliminating manual ACW documentation
- AI-powered quality management evaluating 100% of interactions
- Coaching prioritization based on impact analysis

## CXone Core Architecture

CXone is built on a true cloud-native, multi-tenant architecture with a global point-of-presence network that supports enterprises across North America, Europe, APAC, and Latin America.

## The Digital-First CX Vision

NICE's digital-first strategy is particularly relevant as customer communication preferences continue to shift toward asynchronous digital channels. CXone's digital capabilities support messaging apps (WhatsApp, Apple Business Chat), social platforms, email, web chat, and SMS within a unified agent desktop.

## Competitive Positioning

NICE CXone consistently appears in the top tier of Gartner Magic Quadrant evaluations for its completeness of vision and ability to execute. The platform's AI maturity, particularly Enlighten AI, represents a meaningful differentiation in a crowded market.

For organizations prioritizing AI-powered automation, digital-first engagement, and advanced WFO, CXone is a leading solution worth serious evaluation.`,
  },
  {
    title: "Genesys Cloud CX: The Open Platform Driving Modern Contact Center Innovation",
    category: "cx" as const,
    tags: ["Genesys", "Cloud CX", "Open Platform", "Integration"],
    excerpt: "Genesys Cloud CX has built a reputation as the most developer-friendly and extensible cloud contact center platform. We examine how its open architecture, AppFoundry marketplace, and AI capabilities are enabling unprecedented customization and integration.",
    content: `Genesys Cloud CX occupies a unique position in the contact center market — a platform that combines enterprise-grade capabilities with an openness and extensibility that's rare among major vendors. For organizations with complex integration requirements or unique workflow needs, Genesys Cloud CX's architecture may represent the most compelling option available.

## An Architecture Built for Openness

Genesys Cloud CX is built entirely on AWS, leveraging microservices architecture that enables the platform to evolve rapidly without disrupting existing implementations. The platform exposes hundreds of REST APIs, provides robust webhooks for event-driven integrations, and offers SDKs in multiple programming languages.

This openness isn't just a developer story — it translates directly into business outcomes. Organizations can deeply integrate Genesys with their existing business systems, extend the platform with custom functionality, and build differentiating customer experiences that aren't possible with more closed platforms.

## The AppFoundry Marketplace

Genesys AppFoundry is one of the most extensive third-party integration marketplaces in the contact center industry, featuring 350+ pre-built integrations and applications from ISV partners. This ecosystem dramatically reduces the time and cost of connecting Genesys to enterprise systems.

## Genesys AI and Predictive Engagement

Genesys's AI story centers on several key capabilities:

**Predictive Engagement:** Genesys's signature AI capability uses machine learning to identify website visitors who are struggling or likely to need assistance, enabling proactive chat invitations before customers abandon.

**Genesys Dialog Engine Bot Flows:** The native bot builder enables organizations to create sophisticated conversational flows without external bot platforms.

**AI-Powered Routing:** Agent matching algorithms consider customer history, predicted needs, agent skills, and real-time availability to optimize routing decisions.

## Customer Segments and Use Cases

Genesys Cloud CX is particularly well-suited for organizations with complex CRM integration requirements, enterprises with internal development teams, and companies pursuing best-of-breed AI by integrating third-party AI platforms.`,
  },
  {
    title: "Customer Experience Metrics That Actually Matter in 2025",
    category: "cx" as const,
    tags: ["Metrics", "KPIs", "Customer Experience", "Data"],
    excerpt: "CSAT and NPS remain important, but the CX leaders of 2025 are tracking a much richer set of metrics that better capture the full customer journey. We examine the metrics that matter and how to build a measurement framework that drives real improvement.",
    content: `The contact center industry has been measuring the same metrics for decades — Average Handle Time (AHT), First Call Resolution (FCR), Customer Satisfaction Score (CSAT), Net Promoter Score (NPS). These metrics aren't going away, but sophisticated CX leaders recognize that this traditional measurement set is insufficient for understanding and optimizing the modern customer experience.

## The Problem with Legacy Metrics

Traditional contact center metrics were designed for voice-centric, transaction-based service models. They measure efficiency and satisfaction at the individual interaction level but tell us little about the cumulative customer journey.

## A Modern CX Measurement Framework

### Journey-Level Metrics

**Customer Effort Score (CES) at journey milestones:** Rather than measuring effort only at the interaction level, leading organizations track CES at key journey milestones — first purchase, first service request, renewal, escalation.

**Channel migration rates:** The percentage of customers who start in a preferred channel but must move to a higher-cost channel to resolve their issue.

**Journey completion rates:** For defined journeys, what percentage of customers complete the journey within a defined timeframe?

### Predictive Metrics

**Churn probability scores:** AI-powered models that calculate each customer's churn probability based on interaction patterns, sentiment trends, and behavioral signals.

**Lifetime value impact:** Rather than measuring each interaction in isolation, track how service interactions affect customer lifetime value.

### Operational-to-Outcome Metrics

The most sophisticated CX organizations are connecting operational metrics directly to business outcomes:
- Resolution rate by channel
- Cost-per-outcome
- Agent capability index

## Building Your Measurement Architecture

Implementing a modern measurement framework requires three foundational elements: Data Integration, Attribution Modeling, and Democratized Access.

The organizations that crack this measurement challenge will know exactly which improvements to their customer experience will drive the most business value.`,
  },
  {
    title: "Cisco Webex Calling: Transforming Enterprise Telephony for the Hybrid Work Era",
    category: "intelligent-enterprise" as const,
    tags: ["Cisco Webex", "Cloud Calling", "UCaaS", "Hybrid Work"],
    excerpt: "Cisco Webex Calling has emerged as one of the leading UCaaS platforms for enterprise organizations navigating the complexities of hybrid work. We examine the platform's capabilities, migration considerations, and how it integrates with the broader Webex suite.",
    content: `The enterprise telephony landscape has undergone a seismic shift. The on-premises PBX that served as the backbone of business communications for decades is giving way to cloud-calling platforms that promise greater agility, lower maintenance overhead, and richer integration with collaboration tools. Cisco Webex Calling is at the forefront of this transition.

## What is Webex Calling?

Webex Calling is Cisco's cloud-native, multi-tenant calling solution — essentially a complete replacement for traditional on-premises telephony infrastructure. Rather than managing physical PBX equipment, organizations subscribe to a cloud service that provides all calling functionality — dial tone, direct dial numbers, PBX features, voicemail, auto-attendants, call queues, and more.

## Core Capabilities

**Advanced PBX Features in the Cloud:**
- Hunt groups and call queues with sophisticated routing logic
- Auto-attendant with multi-level menus
- Voicemail with transcription and email delivery
- Call recording with configurable retention policies
- Executive-assistant call handling
- Emergency (E911) compliance with dynamic location support

**Webex App Integration:**
The Webex App is the unified interface for calling, messaging, and meetings. When someone calls your direct number, the call rings in the Webex App on your desktop, mobile device, or desk phone — whichever you prefer.

## The Hybrid Work Imperative

Cisco designed Webex Calling with hybrid work as a first-class concern. Any-Device Calling, Intelligent Call Routing, and Anywhere Collaboration are key pillars enabling the modern distributed workforce.

## Migration Considerations

Migrating enterprise telephony requires careful attention to number porting, emergency services compliance, integration with contact center, and licensing model selection. The transition to cloud calling is not a question of if, but when.`,
  },
  {
    title: "Microsoft Teams as an Enterprise Communications Platform: Beyond Meetings",
    category: "intelligent-enterprise" as const,
    tags: ["Microsoft Teams", "UCaaS", "Collaboration", "Enterprise"],
    excerpt: "Microsoft Teams has evolved far beyond its pandemic-era reputation as a video conferencing tool. We examine Teams as a comprehensive enterprise communications platform, including Teams Phone, Teams Rooms, and the expanding ecosystem of integrations.",
    content: `Few enterprise software stories have been as dramatic as Microsoft Teams. Launched in 2017 as a Slack competitor, Teams was adopted at unprecedented scale during the COVID-19 pandemic, growing from 44 million daily active users in March 2020 to over 300 million today.

## Teams as the Collaboration Fabric

Microsoft's vision for Teams is ambitious: to serve as the primary hub for all enterprise communications and collaboration. This isn't just messaging and video meetings — it's the platform through which work gets done, whether that's managing projects in Planner, analyzing data in Power BI, or handling customer inquiries through integrated service tools.

## Microsoft Teams Phone

Teams Phone has transformed Microsoft Teams into a fully capable enterprise telephony solution. Organizations can now use Teams as their primary business phone system, replacing traditional PBX infrastructure.

**Deployment Models:**
- **Microsoft Calling Plans:** For organizations wanting a fully managed Microsoft service
- **Operator Connect:** A newer model that brings pre-certified carrier partners into the Teams admin experience
- **Direct Routing:** The most flexible option, enabling organizations to connect any SIP-capable carrier to Teams Phone

## Teams Rooms: Reimagining Physical Meeting Spaces

Teams Rooms devices are designed to create meeting equity — ensuring remote participants can see and hear clearly, and that room participants can see and interact with remote participants as if they were there.

## Microsoft Copilot in Teams

Microsoft's integration of AI (Copilot) throughout Teams represents the platform's most significant evolution. Copilot for Teams can summarize meeting discussions, capture action items, draft messages, and help prepare for upcoming meetings.

## The Microsoft Ecosystem Advantage

For organizations already invested in the Microsoft ecosystem, Teams' integration depth creates significant compound value. The question isn't whether Teams belongs in the stack — it does. The more important question is how to maximize its value.`,
  },
  {
    title: "Enterprise Video Conferencing in 2025: Beyond the Pandemic-Era Band-Aid",
    category: "intelligent-enterprise" as const,
    tags: ["Video Conferencing", "Hybrid Work", "Meetings", "AI"],
    excerpt: "The pandemic forced enterprise video adoption at a pace the industry wasn't prepared for. In 2025, the dust has settled and organizations are now making deliberate, strategic decisions about their video infrastructure. We examine the landscape and key decision factors.",
    content: `When the COVID-19 pandemic forced the world into remote work in early 2020, enterprise video conferencing went from a nice-to-have to a business-critical capability overnight. Five years on, organizations are making deliberate, strategic choices about how to build a sustainable video infrastructure.

## The Platform Consolidation Trend

One of the most significant trends in enterprise video is consolidation. The fragmented multi-platform reality of 2020-2022 is giving way to a more deliberate platform strategy. Most enterprises are settling on one or two primary video platforms, driven by integration with existing collaboration tools, security requirements, and total cost of ownership.

The dominant platforms in enterprise video today are Microsoft Teams, Cisco Webex Meetings, and Zoom — with Google Meet maintaining strong presence in Google Workspace-centric organizations.

## The AI Transformation of Meeting Experiences

AI is perhaps the most significant driver of video platform differentiation in 2025. Every major platform has integrated AI capabilities that are genuinely transforming meeting productivity:

**Intelligent Noise Cancellation:** Background noise suppression has become table stakes, but leading platforms now handle complex audio environments with remarkable effectiveness.

**Real-Time Transcription and Translation:** Live captions are now standard, but real-time translation is enabling truly multilingual global collaboration.

**Meeting Intelligence:**
- Automated meeting summaries and action item extraction
- Topic segmentation and chapter creation for long recordings
- Speaker attribution in transcripts
- Smart search across meeting archives

## Meeting Room Technology: The Hybrid Meeting Challenge

The hybrid meeting experience remains the most challenging to get right. Research consistently shows that remote participants feel less included and have more difficulty contributing.

## Security and Compliance Considerations

Enterprise video platforms are carrying an increasing volume of sensitive communications. Security and compliance requirements are increasingly driving platform selection, including end-to-end encryption, legal hold capabilities, and zero-trust architecture compatibility.`,
  },
  {
    title: "Smart Building Technology: Creating the Intelligent Workplace of the Future",
    category: "intelligent-enterprise" as const,
    tags: ["Smart Buildings", "IoT", "Workplace Technology", "Sustainability"],
    excerpt: "Smart building technology has matured from energy management gimmick to strategic enterprise enabler. We explore how integrated building intelligence is improving occupant experience, reducing operating costs, and enabling sustainable workplace strategies.",
    content: `The modern enterprise workplace is no longer just a physical container where work happens — it's an active participant in the work experience. Smart building technology, powered by IoT sensors, AI analytics, and integrated control systems, is transforming office buildings into intelligent environments.

## What Makes a Building "Smart"?

A smart building integrates sensors, connectivity, and analytics across building systems that traditionally operated in isolation: HVAC and environmental control, lighting systems, security and access control, space and occupancy management, energy management, and AV and communications.

## The Workplace Experience Imperative

In a hybrid work environment, the office must earn its place in employees' work schedules. Physical office attendance is now largely voluntary for knowledge workers — people come when the office offers something their home cannot.

Smart building technology directly supports the case for office attendance:

**Friction-Free Access:** Mobile credentials, automatic visitor registration, and touchless building access create a seamless arrival experience.

**Environmental Personalization:** Advanced HVAC systems, lighting that adjusts to individual preferences, and air quality monitoring make the office physically more comfortable.

**Space Availability Intelligence:** Real-time occupancy data showing which areas, rooms, and desks are available removes the frustration of arriving to find expected resources occupied.

## Cisco's Smart Building Vision

Cisco Spaces (formerly DNA Spaces) is Cisco's primary smart building platform, using Cisco network infrastructure as the sensor layer to track occupancy, asset location, and environmental conditions.

## Sustainability and Energy Intelligence

For many organizations, smart building technology is inseparable from sustainability strategy. Buildings account for approximately 40% of global energy consumption. Automated demand response, occupancy-driven energy optimization, and carbon accounting integration are driving adoption.`,
  },
  {
    title: "Wearables and the Intelligent Enterprise: Transforming Frontline Worker Productivity",
    category: "intelligent-enterprise" as const,
    tags: ["Wearables", "Frontline Workers", "IoT", "Employee Experience"],
    excerpt: "Wearable technology has moved beyond consumer fitness trackers to become a serious enterprise tool. For frontline workers in manufacturing, healthcare, logistics, and field service, wearables are driving measurable improvements in productivity, safety, and employee experience.",
    content: `The enterprise wearables market has matured considerably from its early days of smart watch pilots and Google Glass experiments. Today's enterprise wearables are purpose-built for specific work contexts, delivering measurable productivity improvements, safety enhancements, and employee experience benefits.

## The Frontline Worker Opportunity

While knowledge workers have access to sophisticated digital tools, frontline workers in manufacturing, healthcare, logistics, retail, and field service have historically been underserved by enterprise technology. Wearables are closing this gap, bringing enterprise-grade digital capability to workers in contexts where traditional devices simply don't work.

## Smart Glasses and Augmented Reality

Smart glasses with AR overlay capability represent the most transformative wearable technology for frontline enterprise use cases.

**Leading enterprise use cases:**

**Remote Expert Assistance:** A field technician troubleshooting complex equipment failure can connect with a remote expert who sees exactly what the technician sees and can annotate the technician's field of view with guidance.

**Hands-Free Work Instructions:** Maintenance procedures, assembly instructions, and quality inspection checklists can be displayed in the worker's field of view, step by step, without requiring them to consult a paper manual.

**Warehouse Picking:** Vision-picking systems using AR glasses guide warehouse associates through optimal picking routes with visual indicators, dramatically improving accuracy and speed.

## Smart PPE and Safety Wearables

Some of the most compelling enterprise wearable applications are embedded in personal protective equipment, transforming safety gear from passive protection into active safety systems.

## Employee Experience and Wearables

Beyond productivity and safety, wearables are becoming part of the employee experience conversation. Workers equipped with tools that make their jobs easier, safer, and more connected report higher job satisfaction and are more likely to stay.

The organizations winning the frontline worker productivity race are those that have recognized wearables not as gadgets but as serious enterprise tools deserving rigorous evaluation, integration, and change management investment.`,
  },
];

export async function autoSeed(): Promise<void> {
  try {
    const existingUsers = await db.select().from(usersTable).limit(1);
    if (existingUsers.length > 0) {
      console.log("Database already seeded, skipping.");
      return;
    }

    console.log("Auto-seeding database...");

    const [author] = await db.insert(usersTable).values({
      email: "sean.nilsen.consulting@gmail.com",
      passwordHash: await hashPassword("pass123"),
      displayName: "Sean Nilsen",
      firstName: "Sean",
      lastName: "Nilsen",
      role: "author",
      bio: "Technology strategist and consultant specializing in Customer Experience (CX), Contact Center solutions, and Intelligent Enterprise platforms. With over 15 years of experience helping organizations transform their customer engagement strategies, Sean brings deep expertise in Cisco Webex Contact Center, NICE CXone, Genesys, Microsoft Teams, and enterprise collaboration technologies.",
    }).returning();

    await db.insert(usersTable).values({
      email: "sean.nilsen@trace3.com",
      passwordHash: await hashPassword("pass123"),
      displayName: "Sean Nilsen (Admin)",
      firstName: "Sean",
      lastName: "Nilsen",
      role: "admin",
      bio: "Platform administrator and technology leader at Trace3.",
    });

    for (const post of blogPosts) {
      const slug = generateSlug(post.title);
      const readTimeMinutes = estimateReadTime(post.content);
      await db.insert(postsTable).values({
        title: post.title,
        slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: post.tags,
        status: "published",
        authorId: author.id,
        readTimeMinutes,
        viewCount: Math.floor(Math.random() * 500) + 50,
        commentCount: Math.floor(Math.random() * 15),
        publishedAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000),
      });
    }

    console.log("Auto-seed complete: 2 users and 10 blog posts created.");
  } catch (err) {
    console.error("Auto-seed failed:", err);
  }
}
