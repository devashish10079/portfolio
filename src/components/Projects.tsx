import { ArrowUpRight, BookOpen, Store } from 'lucide-react';

const projects = [
  {
    title: 'Basic Tutor Chatbot',
    icon: BookOpen,
    description: 'A Python tutor that retrieves relevant lesson passages, shows its sources, and runs offline by default. Ollama can generate answers from the retrieved passages.',
    stack: 'Python · TF-IDF · Ollama',
    link: 'https://github.com/devashish10079/basic-tutor-chatbot',
    label: 'View tutor source',
  },
  {
    title: 'ShopSphere',
    icon: Store,
    description: 'A storefront with product filters, carts and checkout, plus separate admin workflows for managing inventory and order status.',
    stack: 'React · Express · MongoDB',
    link: 'https://github.com/devashish10079/shopsphere',
    label: 'View ShopSphere source',
  },
];

const Projects = () => (
  <section id="projects" className="portfolio-work" aria-labelledby="work-title">
    <div className="portfolio-shell">
      <div className="work-heading">
        <h2 id="work-title">Selected work</h2>
        <a className="portfolio-link" href="https://github.com/devashish10079?tab=repositories">
          Browse repositories <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <article className="work-feature">
        <div className="work-feature-copy">
          <p className="portfolio-label">Developer tooling</p>
          <h3>RepoLens</h3>
          <p>
            A read-only workspace for exploring public GitHub repositories, asking questions
            with file-and-line citations, and reviewing pull requests.
          </p>
          <p className="work-stack">React · FastAPI · MongoDB · Chroma</p>
          <div className="portfolio-actions">
            <a className="portfolio-button" href="https://repolens-beta-two.vercel.app/?demo=1">
              Try sample repo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="portfolio-link" href="https://github.com/devashish10079/RepoLens">
              View RepoLens source <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="work-preview">
          <img src="/repolens-overview.webp"
            alt="RepoLens overview showing the indexed Atlas API sample and its architecture diagram"
            width="1080" height="723" loading="lazy" decoding="async" />
          <figcaption>RepoLens overview · Atlas API sample</figcaption>
        </figure>
      </article>

      <div className="work-grid">
        {projects.map(({ title, icon: Icon, description, stack, link, label }) => (
          <article className="work-card" key={title}>
            <Icon size={22} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
            <p className="work-stack">{stack}</p>
            <a className="portfolio-link" href={link}>{label} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
