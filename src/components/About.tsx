import { useEffect, useRef } from 'react';
import { Brain, Code, Smartphone, Database, GraduationCap, Award, Binary } from 'lucide-react';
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
      title: 'AI & ML Student',
      description: 'B.Tech in Artificial Intelligence & Machine Learning',
    },
    {
      icon: Code,
      title: 'Full-Stack Builder',
      description: 'React, Next.js, TypeScript, Node.js, Express.js',
    },
    {
      icon: Smartphone,
      title: 'Android Development',
      description: 'Android apps with Kotlin and Jetpack Compose',
    },
    {
      icon: Binary,
      title: 'DSA & CP',
      description: 'C++ problem solving on CodeChef and Codeforces',
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-professional">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              AI/ML student, full-stack developer, and continuous learner
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Bio and Highlights */}
            <div className="space-y-6 fade-in">
              <Card className="card-glow">
                <CardContent className="p-6 md:p-8">
                  <p className="text-base md:text-lg leading-relaxed mb-4">
                    I'm Devashish, a 2nd-year B.Tech student in Artificial Intelligence &amp;
                    Machine Learning at Mirai School of Technology. My focus is on AI/ML and
                    software development, and I spend most of my time building full-stack web and
                    Android applications.
                  </p>
                  <p className="text-base md:text-lg leading-relaxed mb-4">
                    I work with modern technologies including React, Next.js, TypeScript, Node.js,
                    Supabase, PostgreSQL, MongoDB and Jetpack Compose, and I practice Data
                    Structures &amp; Algorithms and competitive programming in C++ alongside my
                    project work.
                  </p>
                  <p className="text-base md:text-lg leading-relaxed">
                    I continuously document my technical learning journey — this portfolio is part
                    of that process.
                  </p>
                </CardContent>
              </Card>

              <div className="grid sm:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <Card key={index} className="card-glow group">
                    <CardContent className="p-4">
                      <highlight.icon className="w-7 h-7 text-primary mb-2" />
                      <h3 className="font-semibold text-sm mb-1">{highlight.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {highlight.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Education, focus and certification */}
            <div className="space-y-6 fade-in" id="education">
              <Card className="card-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    Education
                  </h3>
                  <div>
                    <h4 className="font-semibold">
                      B.Tech in Artificial Intelligence &amp; Machine Learning
                    </h4>
                    <p className="text-sm text-muted-foreground">Mirai School of Technology</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="skill-badge text-xs">2nd Year</span>
                      <span className="skill-badge text-xs">CGPA: 8.4/10</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Certification
                  </h3>
                  <h4 className="font-semibold">Foundations: Data, Data, Everywhere</h4>
                  <p className="text-sm text-muted-foreground">Google / Coursera</p>
                </CardContent>
              </Card>

              <Card className="card-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Current Focus
                  </h3>
                  <ul className="space-y-3 text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <Brain className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Learning AI/ML fundamentals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Code className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Building full-stack applications with Next.js and Supabase</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Binary className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Practicing DSA and contest programming in C++</span>
                    </li>
                  </ul>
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
