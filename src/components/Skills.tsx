import { useEffect, useRef } from 'react';
import { Code, Brain, MessageSquare, Users, Lightbulb, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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

  const technicalSkills = [
    { name: 'C++', level: 'Learning', icon: Code },
    { name: 'Mathematics for CS', level: 'Studying', icon: Brain },
    { name: 'Prompt Engineering', level: 'Practicing', icon: MessageSquare },
    { name: 'AI Tools (Gamma, Notebook LM)', level: 'Exploring', icon: Brain },
    { name: '"AI For Everyone" Course', level: 'In Progress', icon: Target }
  ];

  const softSkills = [
    { name: 'Communication', icon: MessageSquare },
    { name: 'Leadership', icon: Users },
    { name: 'Creative Thinking', icon: Lightbulb }
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Currently building my foundation in AI & ML while developing essential technical and soft skills
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Technical Skills */}
            <div className="fade-in">
              <Card className="card-glow h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Code className="w-6 h-6 text-primary" />
                    </div>
                    Technical Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {technicalSkills.map((skill, index) => (
                    <div key={index} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <skill.icon className="w-5 h-5 text-primary" />
                          <span className="font-medium text-foreground">{skill.name}</span>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className="bg-primary/10 text-primary border-primary/20 group-hover:bg-primary/20 transition-colors duration-300"
                        >
                          {skill.level}
                        </Badge>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            width: skill.level === 'Learning' ? '40%' : 
                                   skill.level === 'Studying' ? '60%' : 
                                   skill.level === 'Practicing' ? '70%' : 
                                   skill.level === 'Exploring' ? '50%' : '65%' 
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Soft Skills */}
            <div className="fade-in">
              <Card className="card-glow h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    Soft Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {softSkills.map((skill, index) => (
                    <div key={index} className="group project-card rounded-lg p-4 border-0">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                          <skill.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                            {skill.name}
                          </h3>
                          <p className="text-muted-foreground text-sm">
                            {skill.name === 'Communication' && 'Strong verbal and written communication abilities'}
                            {skill.name === 'Leadership' && 'Natural ability to guide and inspire teams'}
                            {skill.name === 'Creative Thinking' && 'Innovative problem-solving and ideation skills'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Current Learning */}
          <div className="mt-12 fade-in">
            <Card className="card-glow">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-gradient">Currently Learning</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {['Deep Learning Fundamentals', 'Python for AI', 'Data Structures', 'Statistical Analysis', 'Neural Networks'].map((topic, index) => (
                    <span key={index} className="skill-badge">
                      {topic}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;