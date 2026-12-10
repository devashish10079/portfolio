import { useEffect, useRef, useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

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

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'devashish10079@gmail.com',
      link: 'mailto:devashish10079@gmail.com'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/devashish10079',
      link: 'https://github.com/devashish10079'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/devashish-kumar-0a8295253',
      link: 'https://linkedin.com/in/devashish-kumar-0a8295253'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bareilly, Uttar Pradesh, India',
      link: null
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    if (!formData.name.trim() || !formData.message.trim()) {
      toast({ title: 'Please enter your name and message.', variant: 'destructive' });
      return;
    }
    setIsSending(true);
    
    try {
      // Initialize EmailJS with your public key
      emailjs.init('qphtsBY6WqbyO85vD');
      
      // Send email using EmailJS
      await emailjs.send(
  'service_gwhuxza',
  'template_8sh2dwm',
  {
    from_name: formData.name.trim(),
    from_email: formData.email.trim(),
    message: formData.message.trim(),
    to_email: 'devashish10079@gmail.com'
  }
  );
      
      // Show success toast
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly at devashish10079@gmail.com",
        variant: "destructive"
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Let's Connect
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to collaborate, learn, or just have a conversation about AI and technology? 
              I'd love to hear from you!
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="fade-in">
              <Card className="card-glow h-full">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    Get In Touch
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    I'm currently seeking internship opportunities, collaborative projects, 
                    and connections with fellow developers and AI enthusiasts. Whether you have 
                    a project idea, want to discuss AI/ML, or just want to network, I'm all ears!
                  </p>

                  <div className="space-y-4">
                    {contactInfo.map((contact, index) => (
                      <div key={index} className="group">
                        {contact.link ? (
                          <a
                            href={contact.link}
                            target={contact.link.startsWith('mailto:') ? undefined : '_blank'}
                            rel={contact.link.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            className="flex items-center gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors duration-300"
                          >
                            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                              <contact.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{contact.label}</p>
                              <p className="text-muted-foreground text-sm [overflow-wrap:anywhere] group-hover:text-primary transition-colors duration-300">
                                {contact.value}
                              </p>
                            </div>
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 p-3 rounded-lg">
                            <div className="bg-primary/10 p-2 rounded-lg">
                              <contact.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{contact.label}</p>
                              <p className="text-muted-foreground text-sm">{contact.value}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Status */}
                  <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 shrink-0 bg-primary rounded-full"></div>
                      <span className="font-medium text-primary">
                        Open to remote internships and scoped freelance projects
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="fade-in">
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Send className="w-6 h-6 text-primary" />
                    </div>
                    Send a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-background border-border focus:border-primary"
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-background border-border focus:border-primary"
                        maxLength={254}
                        autoComplete="email"
                        placeholder="Enter your email"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Your Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-background border-border focus:border-primary resize-none"
                        maxLength={3000}
                        placeholder="Tell me about your project, goals and timeline."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSending}
                      aria-busy={isSending}
                      size="lg"
                      className="w-full bg-primary hover:bg-primary-glow text-primary-foreground font-medium shadow-glow hover:shadow-neon transition-all duration-300 hover:scale-[1.02]"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {isSending ? 'Sending…' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
