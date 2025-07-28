import { useEffect, useRef } from 'react';
import { Brain, Heart, Lightbulb, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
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

  const highlights = [
    {
      icon: Brain,
      title: "AI Enthusiast",
      description: "Passionate about artificial intelligence and machine learning technologies"
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Focused on building innovative tech solutions that make a real impact"
    },
    {
      icon: Lightbulb,
      title: "Creative Thinker",
      description: "Love exploring new ideas and pushing the boundaries of what's possible"
    },
    {
      icon: Heart,
      title: "Naturally Curious",
      description: "Always eager to learn, grow, and embrace fresh experiences"
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
          </div>

          {/* Bio */}
          <div className="mb-16 fade-in">
            <Card className="card-glow">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I'm <span className="text-neon font-semibold">Devashish</span>, a college freshman at{' '}
                  <span className="text-primary font-medium">Mirai School of Technology</span>, currently pursuing a degree in{' '}
                  <span className="text-primary font-medium">Artificial Intelligence and Machine Learning</span>. 
                  I'm deeply passionate about building innovative tech solutions that make people's lives easier.
                </p>
                <br />
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Naturally curious and driven, I thrive on exploring new ideas, learning continuously, 
                  and embracing fresh experiences that challenge and grow me. Every day is an opportunity 
                  to discover something new in the fascinating world of AI and technology.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 gap-6 fade-in">
            {highlights.map((highlight, index) => (
              <Card key={index} className="card-glow group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <highlight.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground">
                        {highlight.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Current Status */}
          <div className="mt-16 text-center fade-in">
            <Card className="card-glow inline-block">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-lg font-medium text-primary">
                    Currently Open for Internships & Collaborations
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;