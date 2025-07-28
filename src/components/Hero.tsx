import { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'College Freshman Excited About AI & ML | Building Skills for the Future of Tech';
  
  useEffect(() => {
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
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                alt="Devashish"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-background rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gradient">
          Devashish
        </h1>
        <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
          AI & ML Engineering Undergraduate
        </h2>

        {/* Typing Animation */}
        <div className="text-lg md:text-xl text-foreground mb-8 h-16 flex items-center justify-center">
          <span className="typing-animation">
            {displayedText}
          </span>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12">
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            onClick={() => window.open('https://github.com/devashish10079', '_blank')}
          >
            <Github className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            onClick={() => window.open('https://linkedin.com/in/devashish-kumar-0a8295253', '_blank')}
          >
            <Linkedin className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            onClick={() => window.open('mailto:devashish10079@gmail.com')}
          >
            <Mail className="w-5 h-5" />
          </Button>
        </div>

        {/* CTA Button */}
        <Button
          size="lg"
          className="bg-primary hover:bg-primary-glow text-primary-foreground font-medium px-8 py-3 rounded-full shadow-glow hover:shadow-neon transition-all duration-300 hover:scale-105"
          onClick={() => scrollToSection('about')}
        >
          Explore My Journey
          <ArrowDown className="ml-2 w-4 h-4 animate-bounce" />
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-8 bg-gradient-to-b from-primary to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;