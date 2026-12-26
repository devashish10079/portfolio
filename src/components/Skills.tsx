import { Code2, Cpu, Database, Globe, Server, TestTube2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SKILL_GROUPS } from '@/data/portfolio';

const ICONS: Record<string, typeof Code2> = {
  frontend: Globe,
  backend: Server,
  ai: Cpu,
  databases: Database,
  testing: TestTube2,
  foundations: Code2,
};

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="cin-kicker block mb-3">CAPABILITIES</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gradient tracking-tight">
              Technical Skills
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
              Core tools I use across full-stack engineering, applied AI retrieval, databases, and automated testing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => {
              const Icon = ICONS[group.id] ?? Code2;
              return (
                <Card key={group.id} className="border border-border bg-card/50 rounded-2xl h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-3 text-base font-semibold">
                      <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {group.skills.join(' · ')}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
