export type Answer = { text: string; section?: string; label?: string };

export function answerQuestion(question: string): Answer {
  const q = question.toLowerCase();
  if (/price|cost|budget|rate|quote|charge/.test(q)) return { text: 'Pricing depends on scope, requirements and timeline. Send a project brief for a quote; no fixed rates or delivery dates are promised here.', section: 'contact', label: 'Request a quote' };
  if (/repolens/.test(q)) return { text: 'RepoLens is a read-only workspace for exploring public GitHub repositories, asking questions with file-and-line citations, and reviewing pull requests. The featured project links to a sample demo.', section: 'projects', label: 'Explore RepoLens' };
  if (/tutor/.test(q)) return { text: 'Basic Tutor Chatbot answers Python questions using indexed lesson passages and shows the source text. It runs offline by default and can use Ollama for generation.', section: 'projects', label: 'See projects' };
  if (/shopsphere/.test(q)) return { text: 'ShopSphere is a React and Express storefront with MongoDB persistence, customer checkout, and an admin panel.', section: 'projects', label: 'See projects' };
  if (/intern|hire|availab|job|contact|email|remote/.test(q)) return { text: 'Devashish is open to discussing remote internships and scoped freelance projects. Use the contact form to confirm availability and requirements.', section: 'contact', label: 'Get in touch' };
  if (/service|freelanc|website|dashboard|prototype|build/.test(q)) return { text: 'Services available for discussion include responsive websites, business dashboards and scoped web application prototypes. See the services section for deliverables.', section: 'services', label: 'See services' };
  if (/skill|stack|technolog|react|typescript|python|ai|learn/.test(q)) return { text: 'Devashish is an AI/ML student whose portfolio describes React, TypeScript, Node.js, Python and Android development. AI/ML is an ongoing learning focus; specific expertise should be discussed directly.', section: 'skills', label: 'See skills' };
  if (/project|portfolio|work|github/.test(q)) return { text: 'Featured personal projects include RepoLens, Basic Tutor Chatbot and ShopSphere. Explore the project descriptions for details.', section: 'projects', label: 'See projects' };
  return { text: 'I am a rule-based guide to this portfolio, not a general AI model. I can answer questions about projects, services, technologies and contact options. For anything else, please contact Devashish.', section: 'contact', label: 'Ask Devashish' };
}
