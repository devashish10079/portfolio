import { useEffect, useRef } from 'react';
import { Code, Globe, Database, Smartphone, Cpu } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const skillGroups = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['C++', 'Python', 'JavaScript', 'TypeScript', 'Kotlin', 'Java', 'HTML', 'CSS'],
    },
    {
      title: 'Web & Backend',
      icon: Globe,
      skills: ['Next.js', 'React', 'Node.js', 'Express.js', 'EJS', 'REST APIs'],
    },
    {
      title: 'Databases & Cloud',
      icon: Database,
      skills: ['PostgreSQL', 'Supabase', 'MongoDB'],
    },
    {
      title: 'Mobile',
      icon: Smartphone,
      skills: ['Android', 'Jetpack Compose'],
    },
    {
      title: 'Core',
      icon: Cpu,
      skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Git', 'GitHub'],
    },
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Technologies I use across web, backend, mobile and algorithmic work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, index) => (
              <div key={index} className="fade-in">
                <Card className="card-glow h-full group">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                        <group.icon className="w-5 h-5 text-primary" />
                      </div>
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="skill-badge text-xs md:text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
