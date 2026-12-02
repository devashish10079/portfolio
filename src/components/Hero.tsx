import { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Web Developer · AI/ML Student · Open to Project Collaboration';

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedText(fullText);
      return;
    }
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const stack = ['Next.js', 'TypeScript', 'React', 'Node.js', 'Supabase', 'PostgreSQL', 'Android'];

  return (
    <section id="home" className="min-h-screen hero-gradient flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Content */}
      <div className="container mx-auto px-6 text-center z-10 fade-in visible">
        {/* Profile Picture */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary to-primary-glow p-1 shadow-glow">
              <img
                src="https://i.postimg.cc/MG7zyG4V/photo-web.jpg"
                alt="Devashish, B.Tech AI & ML student and full-stack developer"
                className="w-full h-full rounded-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-background rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gradient tracking-tight">
          DEVASHISH
        </h1>
        <h2 className="text-lg md:text-2xl text-muted-foreground mb-6 max-w-3xl mx-auto">
          B.Tech Artificial Intelligence &amp; Machine Learning student building full-stack web
          and Android applications
        </h2>

        {/* Typing Animation */}
        <div className="text-base md:text-xl text-foreground mb-8 min-h-[3.5rem] flex items-center justify-center px-2">
          <span>{displayedText}</span>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-2xl mx-auto">
          {stack.map((tech) => (
            <span key={tech} className="skill-badge text-xs md:text-sm">
              {tech}
            </span>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12">
          <a href="https://github.com/devashish10079" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </Button>
          </a>
          <a
            href="https://linkedin.com/in/devashish-kumar-0a8295253/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Linkedin className="w-5 h-5" />
            </Button>
          </a>
          <a href="mailto:devashish10079@gmail.com" aria-label="Send an email">
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Mail className="w-5 h-5" />
            </Button>
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary-glow text-primary-foreground font-medium px-8 py-3 rounded-full shadow-glow hover:shadow-neon transition-all duration-300 hover:scale-105"
            onClick={() => scrollToSection('projects')}
          >
            View Projects
            <ArrowDown className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium px-8 py-3 rounded-full transition-all duration-300"
            onClick={() => scrollToSection('contact')}
          >
            Discuss a Project
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-8 bg-gradient-to-b from-primary to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;
