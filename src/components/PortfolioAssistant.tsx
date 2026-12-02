import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { answerQuestion, type Answer } from '@/lib/portfolio-assistant';

const suggestions = ['What services do you offer?', 'Tell me about TruckMate', 'What is your tech stack?', 'How can I hire you?'];
type Exchange = { question: string; answer: Answer };

export default function PortfolioAssistant() {
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState<Exchange[]>([]);
  const [open, setOpen] = useState(false);

  function ask(value: string) {
    const trimmed = value.trim().slice(0, 300);
    if (!trimmed) return;
    setHistory(previous => [...previous.slice(-9), { question: trimmed, answer: answerQuestion(trimmed) }]);
    setQuestion('');
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="fixed bottom-5 right-5 z-40 rounded-full shadow-lg gap-2" aria-label="Open portfolio assistant"><MessageCircle className="w-5 h-5" aria-hidden="true" /> <span>Ask me</span></Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
        <DialogHeader><DialogTitle>Portfolio assistant</DialogTitle><DialogDescription>Instant, rule-based answers about projects and services. No AI API or external message storage.</DialogDescription></DialogHeader>
        <div className="flex flex-wrap gap-2">
          {suggestions.map(item => <Button key={item} variant="outline" size="sm" className="h-auto whitespace-normal text-left" onClick={() => ask(item)}>{item}</Button>)}
        </div>
        <div className="max-h-[35vh] overflow-y-auto space-y-3 p-1" role="log" aria-live="polite" aria-label="Conversation">
          {history.length === 0 && <p className="text-sm text-muted-foreground">Hello! Ask about the portfolio or choose a suggested question.</p>}
          {history.map(({ question: asked, answer }, i) => <div key={i} className="space-y-2">
            <p className="rounded-lg bg-primary text-primary-foreground p-3 text-sm break-words">{asked}</p>
            <div className="rounded-lg bg-muted p-3 text-sm"><p>{answer.text}</p>{answer.section && <a className="inline-block mt-2 underline font-medium" href={'#' + answer.section} onClick={() => setOpen(false)}>{answer.label}</a>}</div>
          </div>)}
        </div>
        <form className="flex gap-2" onSubmit={event => { event.preventDefault(); ask(question); }}>
          <Input aria-label="Your question" placeholder="Ask about my work…" value={question} onChange={event => setQuestion(event.target.value)} maxLength={300} />
          <Button type="submit" size="icon" disabled={!question.trim()} aria-label="Send question"><Send className="w-4 h-4" /></Button>
        </form>
        <Button variant="ghost" size="sm" onClick={() => { setHistory([]); setQuestion(''); }}>Clear conversation</Button>
      </DialogContent>
    </Dialog>
  );
}
