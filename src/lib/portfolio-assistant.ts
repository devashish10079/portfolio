export type Answer = { text: string; section?: string; label?: string };

export function answerQuestion(question: string): Answer {
  const q = question.toLowerCase();
  if (/price|cost|budget|rate|quote|charge/.test(q)) return { text: 'Pricing depends on scope, requirements and timeline. Send a project brief for a quote; no fixed rates or delivery dates are promised here.', section: 'contact', label: 'Request a quote' };
  if (/truck|fleet|logistic|gps/.test(q)) return { text: 'TruckMate is a personal logistics project featuring fleet, trip and expense workflows and GPS-based tracking. Its reported stack includes Next.js, Supabase, PostgreSQL and Android. Commercial results have not been published.', section: 'projects', label: 'Explore projects' };
  if (/store|mongo|express/.test(q)) return { text: 'The Mobile Store Management System is an MVC-oriented application using Node.js, Express, MongoDB and EJS, with CRUD and persistence workflows.', section: 'projects', label: 'Explore projects' };
  if (/intern|hire|availab|job|contact|email|remote/.test(q)) return { text: 'Devashish is open to discussing remote internships and scoped freelance projects. Use the contact form to confirm availability and requirements.', section: 'contact', label: 'Get in touch' };
  if (/service|freelanc|website|dashboard|prototype|build/.test(q)) return { text: 'Services available for discussion include responsive websites, business dashboards and scoped web application prototypes. See the services section for deliverables.', section: 'services', label: 'See services' };
  if (/skill|stack|technolog|react|typescript|python|ai|learn/.test(q)) return { text: 'Devashish is an AI/ML student whose portfolio describes React, TypeScript, Node.js, Supabase and Android projects. AI/ML is an ongoing learning focus; specific expertise should be discussed directly.', section: 'skills', label: 'See skills' };
  if (/project|portfolio|work|github/.test(q)) return { text: 'Featured personal projects include TruckMate, Mobile Store Management System and AI Journey. Explore the project descriptions for details.', section: 'projects', label: 'See projects' };
  return { text: 'I am a rule-based guide to this portfolio, not a general AI model. I can answer questions about projects, services, technologies and contact options. For anything else, please contact Devashish.', section: 'contact', label: 'Ask Devashish' };
}
