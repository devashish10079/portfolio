import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Code2, Heart, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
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

  const projects = [
    {
      title: 'LoveWise',
      subtitle: 'AI-Powered Relationship Chatbot',
      description: 'LoveWise is an AI chatbot designed to assist users with relationship queries and emotional concerns. It offers empathetic, real-time suggestions using conversational intelligence, aiming to be a supportive companion for those navigating personal challenges.',
      technologies: ['Lovable.ai', 'C++', 'Node.js', 'HTML'],
      status: 'In Development',
      role: 'Solo Developer',
      icon: Heart,
      gradient: 'from-red-500 to-pink-500'
    }
  ];

  const upcomingProjects = [
    {
      title: 'Smart Study Assistant',
      description: 'AI-powered study companion for personalized learning',
      technologies: ['Python', 'Machine Learning', 'NLP'],
      icon: Brain
    },
    {
      title: 'Code Review Bot',
      description: 'Automated code analysis and improvement suggestions',
      technologies: ['JavaScript', 'AI APIs', 'React'],
      icon: Code2
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building innovative solutions that combine AI technology with real-world applications
            </p>
          </div>

          {/* Main Project */}
          <div className="mb-16 fade-in">
            {projects.map((project, index) => (
              <Card key={index} className="project-card border-2">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <project.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl md:text-3xl text-foreground">
                          {project.title}
                        </CardTitle>
                        <p className="text-lg text-primary font-medium">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {project.status}
                      </Badge>
                      <Badge variant="outline" className="border-primary/30">
                        {project.role}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {project.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="skill-badge text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      disabled
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Coming Soon
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      disabled
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upcoming Projects */}
          <div className="fade-in">
            <h3 className="text-2xl font-bold text-center mb-8 text-gradient">
              Upcoming Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {upcomingProjects.map((project, index) => (
                <Card key={index} className="card-glow group">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                        <project.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs bg-muted">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center fade-in">
            <Card className="card-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-gradient">
                  Let's Build Something Amazing Together
                </h3>
                <p className="text-muted-foreground mb-6">
                  I'm always excited to work on new projects and collaborate with fellow developers and innovators.
                </p>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-glow text-primary-foreground"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get In Touch
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;