import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { PROFILE } from '@/data/portfolio';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: PROFILE.email,
      link: `mailto:${PROFILE.email}`,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: PROFILE.githubLabel,
      link: PROFILE.githubUrl,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: PROFILE.linkedinLabel,
      link: PROFILE.linkedinUrl,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PROFILE.location,
      link: null,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      setStatus({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.length < 10) {
      setStatus({ type: 'error', text: 'Please include a short message (at least 10 characters).' });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      emailjs.init('qphtsBY6WqbyO85vD');
      await emailjs.send('service_gwhuxza', 'template_8sh2dwm', {
        from_name: name,
        from_email: email,
        message,
        to_email: PROFILE.email,
      });

      const okText = 'Message sent successfully. I will get back to you soon.';
      setStatus({ type: 'success', text: okText });
      toast({ title: 'Message sent', description: okText });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      const errText = `Could not send automatically. Please email me directly at ${PROFILE.email}.`;
      setStatus({ type: 'error', text: errText });
      toast({
        title: 'Failed to send message',
        description: errText,
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (status) setStatus(null);
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-20 bg-card/40">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="cin-kicker block mb-3">CONTACT</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gradient tracking-tight">
              Get in Touch
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
              {PROFILE.availability}. Reach out for remote internships, scoped projects, or open-source collaboration.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 min-w-0">
            <Card className="border border-border bg-card/60 rounded-2xl h-full min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  Direct Links
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {contactInfo.map((contact) => (
                    <div key={contact.label}>
                      {contact.link ? (
                        <a
                          href={contact.link}
                          target={contact.link.startsWith('mailto:') ? undefined : '_blank'}
                          rel={contact.link.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary/5 transition-colors"
                        >
                          <div className="bg-primary/10 p-2 rounded-lg shrink-0">
                            <contact.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground">{contact.label}</p>
                            <p className="text-xs md:text-sm text-muted-foreground break-all">
                              {contact.value}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-3 rounded-xl">
                          <div className="bg-primary/10 p-2 rounded-lg shrink-0">
                            <contact.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{contact.label}</p>
                            <p className="text-xs md:text-sm text-muted-foreground">
                              {contact.value}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-primary/10 rounded-xl border border-primary/25 text-sm text-primary font-medium">
                  {PROFILE.availability}
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card/60 rounded-2xl min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Send className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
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
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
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
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                      Your Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-background border-border focus:border-primary resize-none"
                      placeholder="Tell me about the role, project scope, or timeline."
                    />
                  </div>

                  {status && (
                    <p
                      role={status.type === 'error' ? 'alert' : 'status'}
                      className={`text-xs rounded-lg px-3 py-2 border ${
                        status.type === 'error'
                          ? 'bg-destructive/10 text-red-200 border-destructive/40'
                          : 'bg-primary/10 text-primary border-primary/30'
                      }`}
                    >
                      {status.text}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-colors"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
