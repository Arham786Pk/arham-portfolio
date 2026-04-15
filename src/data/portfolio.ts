import {
  HiCpuChip, HiChatBubbleLeftRight, HiPhone, HiCog6Tooth,
  HiCommandLine, HiBeaker, HiCircleStack, HiGlobeAlt,
} from "react-icons/hi2";
import type { IconType } from "react-icons";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  image?: string;
}

export interface SkillCategory {
  title: string;
  icon: IconType;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export const projects: Project[] = [
  {
    title: "LuxuryCarHire WhatsApp Agent",
    description:
      "Fully autonomous WhatsApp AI concierge handling booking lifecycle — availability checks, live pricing quotes, booking creation, confirmation emails, and post-rental support. Built with Next.js, Vercel AI SDK, GPT-4.1, database-backed memory, and tool calling.",
    tags: ["GPT-4.1", "Next.js", "Vercel AI SDK", "WhatsApp", "Tool Calling"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "Peterborough Plumbers WhatsApp Agent",
    description:
      "WhatsApp customer-service AI agent with GPT-powered booking flow, quote handling, dispatch loop, knowledge search, and conversation memory. Built with n8n and WhatsApp automation.",
    tags: ["GPT", "n8n", "WhatsApp", "Automation", "Knowledge Search"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "AI WhatsApp Bot & Calling Agent",
    description:
      "End-to-end AI communication system with WhatsApp chat, AI-powered calling, call logs, meetings, and email automation dashboard. Built using Meta API, Twilio, ElevenLabs, and n8n.",
    tags: ["Twilio", "ElevenLabs", "Meta API", "n8n", "AI Calling"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "Chat with Your Document — RAG System",
    description:
      "RAG chatbot with web retrieval, Mistral LLM, FAISS vector database, and Streamlit deployment. Upload documents and ask questions with source-grounded answers.",
    tags: ["RAG", "Mistral", "FAISS", "LangChain", "Streamlit"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "Diabetic Retinopathy Detection",
    description:
      "Deep learning classification system for five-stage diabetic retinopathy detection using EfficientNet, Swin Transformer, and ensemble learning. Final year research project.",
    tags: ["Deep Learning", "EfficientNet", "Swin Transformer", "Medical AI"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "AI Customer Support Agent",
    description:
      "Intelligent customer support agent with context-aware responses, ticket routing, FAQ search, and escalation logic. Integrates with CRM systems for seamless customer data access.",
    tags: ["GPT", "LangChain", "CRM", "API Integration"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "AI Email Automation System",
    description:
      "Automated email classification, response generation, and follow-up scheduling using LLMs. Handles lead nurturing, support tickets, and newsletter personalization.",
    tags: ["GPT", "n8n", "Email API", "Automation"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "Multi-Agent Research Assistant",
    description:
      "CrewAI-powered multi-agent system for automated research — web scraping, summarization, fact-checking, and report generation with structured outputs.",
    tags: ["CrewAI", "LangChain", "Web Scraping", "Multi-Agent"],
    github: "https://github.com/Arham786Pk",
  },
  {
    title: "Voice-Powered AI Assistant",
    description:
      "Real-time voice assistant with speech-to-text (Whisper), LLM processing, and text-to-speech (ElevenLabs). Supports multi-turn conversations with memory.",
    tags: ["Whisper", "ElevenLabs", "GPT", "Real-time Audio"],
    github: "https://github.com/Arham786Pk",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Agentic AI & LLMs",
    icon: HiCpuChip,
    skills: [
      "Agentic AI",
      "LangChain",
      "LangGraph",
      "CrewAI",
      "AutoGen",
      "Prompt Engineering",
      "GPT / Claude / Mistral",
      "Open-source LLMs",
      "RAG Systems",
      "Function Calling",
      "Chain-of-Thought",
    ],
  },
  {
    title: "AI Automation",
    icon: HiCog6Tooth,
    skills: [
      "n8n Workflows",
      "Meta / WhatsApp API",
      "Twilio",
      "ElevenLabs",
      "OpenAI Whisper",
      "Zapier",
      "Make.com",
      "API Integrations",
      "Business Automation",
      "Webhook Orchestration",
    ],
  },
  {
    title: "ML / DL / NLP",
    icon: HiBeaker,
    skills: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Transformers",
      "Fine-tuning",
      "Hugging Face",
    ],
  },
  {
    title: "AI Tools & Platforms",
    icon: HiGlobeAlt,
    skills: [
      "OpenAI API",
      "Vercel AI SDK",
      "FAISS",
      "Pinecone",
      "ChromaDB",
      "Embeddings",
      "Vector Databases",
      "Streamlit",
      "Tool Calling",
      "Structured Outputs",
    ],
  },
];

export const expertiseAreas = [
  {
    icon: HiChatBubbleLeftRight,
    title: "AI Chatbots",
    description:
      "Intelligent conversational AI agents for WhatsApp, web, and custom platforms with memory, tool calling, and context-aware responses.",
  },
  {
    icon: HiPhone,
    title: "AI Calling Agents",
    description:
      "Voice-powered AI agents using Twilio and ElevenLabs for automated outbound/inbound calls with natural conversation flow.",
  },
  {
    icon: HiCircleStack,
    title: "RAG Systems",
    description:
      "Retrieval-Augmented Generation pipelines with vector databases, document processing, and source-grounded LLM answers.",
  },
  {
    icon: HiCpuChip,
    title: "Multi-Agent Workflows",
    description:
      "Orchestrated multi-agent systems using CrewAI and LangChain for complex task decomposition and autonomous execution.",
  },
  {
    icon: HiCog6Tooth,
    title: "Business Automation",
    description:
      "End-to-end automation workflows with n8n, API integrations, email systems, and CRM connectivity for business operations.",
  },
  {
    icon: HiCommandLine,
    title: "LLM-Powered Apps",
    description:
      "Production-grade applications built on GPT, Mistral, and open-source LLMs with tool calling, streaming, and structured outputs.",
  },
];

export const certifications: Certification[] = [
  { title: "Multi-Agent Systems", issuer: "CrewAI" },
  { title: "Fundamentals of Generative AI", issuer: "Microsoft" },
  { title: "AI Python for Beginners", issuer: "Coursera" },
  { title: "AI in ACCA", issuer: "Blackstone School of Law & Business" },
  { title: "AI Workshop", issuer: "Superior University" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#expertise", label: "Expertise" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const socialLinks = {
  github: "https://github.com/Arham786Pk",
  linkedin: "https://www.linkedin.com/in/hafiz-arham/",
  email: "arham786pk@gmail.com",
  phone: "+92 318 4858069",
};
