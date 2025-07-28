import { useEffect, useRef } from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Education = () => {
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

  const educationData = [
    {
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Mirai School of Technology',
      period: '2025 – 2029 (Expected)',
      status: 'Current',
      description: 'Pursuing comprehensive education in AI/ML fundamentals, including mathematics, programming, and practical applications.',
      highlights: ['AI Fundamentals', 'Machine Learning Algorithms', 'Data Science', 'Neural Networks']
    },
    {
      degree: 'Class 12 – Science (PCM)',
      institution: 'Hellens School, CBSE Board',
      period: '2022 – 2024',
      status: 'Completed',
      description: 'Strong foundation in Physics, Chemistry, and Mathematics with focus on analytical and problem-solving skills.',
      highlights: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science']
    },
    {
      degree: 'Class 10',
      institution: 'Oak Grove School, CBSE Board',
      period: '2014 – 2022',
      status: 'Completed',
      description: 'Comprehensive secondary education with excellent academic performance and active participation in extracurriculars.',
      highlights: ['Academic Excellence', 'Leadership Activities', 'Science Olympiad', 'Mathematics Competition']
    }
  ];

  const certifications = [
    {
      title: '"AI For Everyone" Course',
      provider: 'DeepLearning.AI',
      status: 'In Progress',
      description: 'Comprehensive introduction to AI concepts and applications'
    }
  ];

  return (
    <section ref={sectionRef} id="education" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My academic journey building a strong foundation in AI, ML, and computer science
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8 fade-in">
            {educationData.map((edu, index) => (
              <Card key={index} className="card-glow">
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon and Status */}
                    <div className="flex-shrink-0">
                      <div className="bg-primary/10 p-4 rounded-full">
                        <GraduationCap className="w-8 h-8 text-primary" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-primary font-medium">
                            {edu.institution}
                          </p>
                        </div>
                        <div className="flex flex-col sm:items-end gap-2 mt-2 sm:mt-0">
                          <Badge 
                            variant={edu.status === 'Current' ? 'default' : 'secondary'}
                            className={edu.status === 'Current' ? 'bg-primary text-primary-foreground' : ''}
                          >
                            {edu.status}
                          </Badge>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Calendar className="w-4 h-4" />
                            {edu.period}
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {edu.description}
                      </p>

                      <div>
                        <h4 className="font-semibold text-foreground mb-3">Key Highlights:</h4>
                        <div className="flex flex-wrap gap-2">
                          {edu.highlights.map((highlight, highlightIndex) => (
                            <span key={highlightIndex} className="skill-badge text-sm">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-16 fade-in">
            <h3 className="text-2xl font-bold text-center mb-8 text-gradient">
              Certifications & Courses
            </h3>
            <div className="grid gap-6">
              {certifications.map((cert, index) => (
                <Card key={index} className="card-glow group">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                        <Award className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-lg font-semibold text-foreground">
                            {cert.title}
                          </h4>
                          <Badge 
                            variant="secondary" 
                            className="bg-primary/10 text-primary border-primary/20"
                          >
                            {cert.status}
                          </Badge>
                        </div>
                        <p className="text-primary font-medium mb-2">
                          {cert.provider}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {cert.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="mt-16 text-center fade-in">
            <Card className="card-glow inline-block">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-lg font-medium text-foreground">
                    Based in Bareilly, Uttar Pradesh, India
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

export default Education;