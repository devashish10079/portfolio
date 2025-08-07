import { useEffect, useRef } from 'react';
import { Brain, Heart, Lightbulb, Target, GraduationCap, Code } from 'lucide-react';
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
    <section ref={sectionRef} id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-professional">
              About Me
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Passionate about AI, driven by curiosity, and always eager to learn
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Bio and Highlights */}
            <div className="space-y-6 fade-in">
              <Card className="card-glow">
                <CardContent className="p-8">
                  <p className="text-lg leading-relaxed mb-4">
                    I'm Devashish, a college freshman at Mirai School of Technology, currently pursuing a degree in 
                    Artificial Intelligence and Machine Learning. I'm deeply passionate about building innovative 
                    tech solutions that make people's lives easier.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Naturally curious and driven, I thrive on exploring new ideas, learning continuously, 
                    and embracing fresh experiences that challenge and grow me.
                  </p>
                </CardContent>
              </Card>
              
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <Card key={index} className="card-glow group">
                    <CardContent className="p-4 text-center">
                      <highlight.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold text-sm">{highlight.title}</h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Current Focus and Education */}
            <div className="space-y-6 fade-in">
              <Card className="card-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Current Focus</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      <span>B.Tech in AI & ML at Mirai School of Technology</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Brain className="w-5 h-5 text-primary" />
                      <span>Exploring AI tools and prompt engineering</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Code className="w-5 h-5 text-primary" />
                      <span>Learning C++ and mathematics for CS</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="card-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Education</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">B.Tech in AI & ML</h4>
                      <p className="text-sm text-muted-foreground">Mirai School of Technology • 2025-2029</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Class 12 - Science (PCM)</h4>
                      <p className="text-sm text-muted-foreground">Hellens School, CBSE • 2022-2024</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Class 10</h4>
                      <p className="text-sm text-muted-foreground">Oak Grove School, CBSE • 2014-2022</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-glow">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                    <span className="text-lg font-medium text-primary">
                      Open for Internships
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;