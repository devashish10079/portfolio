import { Heart, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Left side - Name and tagline */}
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-gradient mb-2">Devashish</h3>
              <p className="text-muted-foreground">
                AI & ML Engineering Undergraduate
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                onClick={() => window.open('https://github.com/devashish10079', '_blank')}
              >
                <Github className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                onClick={() => window.open('https://linkedin.com/in/devashish-kumar-0a8295253', '_blank')}
              >
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                onClick={() => window.open('mailto:devashish10079@gmail.com')}
              >
                <Mail className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

          {/* Bottom section */}
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <span>© {currentYear} Devashish. Built with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>using React & Lovable.ai</span>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="hover:text-primary cursor-pointer transition-colors duration-300">
                Privacy
              </span>
              <span className="hover:text-primary cursor-pointer transition-colors duration-300">
                Terms
              </span>
              <span className="hover:text-primary cursor-pointer transition-colors duration-300">
                Contact
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;