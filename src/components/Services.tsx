import { ArrowRight, Code2, LayoutDashboard, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  { title: 'Responsive websites', icon: Globe, description: 'Landing pages and portfolio sites for founders and small teams.', deliverables: ['Mobile-friendly React interface', 'Contact form and basic SEO', 'Deployment handover'] },
  { title: 'Business dashboards', icon: LayoutDashboard, description: 'Interfaces for managing and understanding operational data.', deliverables: ['Reusable dashboard components', 'Charts and data views', 'Scoped API integration'] },
  { title: 'Web application prototypes', icon: Code2, description: 'Small, clearly scoped prototypes to validate a product idea, including AI-assisted workflows where appropriate.', deliverables: ['Requirements and technical scope', 'Working prototype', 'Documentation and handover'] },
];

export default function Services() {
  return (
    <section id="services" className="py-20 scroll-mt-24" aria-labelledby="services-heading">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 id="services-heading" className="text-4xl md:text-5xl font-bold text-gradient mb-4">How I can help</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Open to scoped freelance projects and collaborations. We agree on deliverables, timeline and pricing before work begins.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map(({ title, icon: Icon, description, deliverables }) => (
            <Card key={title} className="project-card flex flex-col">
              <CardHeader><Icon className="w-8 h-8 text-primary mb-3" aria-hidden="true" /><CardTitle className="text-xl">{title}</CardTitle></CardHeader>
              <CardContent className="flex flex-col flex-1 gap-4">
                <p className="text-muted-foreground">{description}</p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">{deliverables.map(item => <li key={item}>{item}</li>)}</ul>
                <Button asChild variant="outline" className="mt-auto"><a href="#contact">Discuss scope <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></a></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
