import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ChatMessage {
  id: string;
  sender: 'host' | 'visitor';
  author: string;
  text: string;
}

interface ConnectSectionProps {
  data: PortfolioData;
}

export const ConnectSection: React.FC<ConnectSectionProps> = ({ data }) => {
  const initialMessages: ChatMessage[] = data.contact.welcomeMessages.map((msg, idx) => ({
    id: `welcome-${idx}`,
    sender: 'host',
    author: data.profile.firstName,
    text: msg,
  }));

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [name, setName] = useState('');
  const [messageText, setMessageText] = useState('');

  const buildSmartReply = (query: string): string => {
    const q = query.toLowerCase();
    const matchedProject = data.projects.find((p) => q.includes(p.title.toLowerCase()));
    if (matchedProject) {
      return `${matchedProject.title} (${matchedProject.domain}): ${matchedProject.summary} Built with ${matchedProject.techStack.join(', ')}. ${matchedProject.impact}`;
    }
    if (q.includes('skill') || q.includes('stack') || q.includes('ml') || q.includes('tech')) {
      const summary = data.skillDomains
        .map((d) => `${d.title}: ${d.skills.join(', ')}`)
        .join(' | ');
      return `Core technical toolkit — ${summary}.`;
    }
    if (q.includes('intern') || q.includes('hire') || q.includes('role') || q.includes('available')) {
      return `${data.contact.availabilityNote} Education: ${data.resume.education}. Feel free to reach out via LinkedIn or GitHub above.`;
    }
    return `Thanks for reaching out! Your message has been logged in this conversation preview. You can also explore my ${data.projects.length} featured projects or view my resume above.`;
  };

  const sendMessage = (senderName: string, body: string) => {
    const cleanBody = body.trim();
    if (!cleanBody) return;
    const cleanName = senderName.trim() || 'Visitor';

    const visitorMsg: ChatMessage = {
      id: `v-${Date.now()}`,
      sender: 'visitor',
      author: cleanName,
      text: cleanBody,
    };

    const replyMsg: ChatMessage = {
      id: `h-${Date.now() + 1}`,
      sender: 'host',
      author: data.profile.lastName.replace('.', ''),
      text: buildSmartReply(cleanBody),
    };

    setMessages((prev) => [...prev, visitorMsg]);
    setTimeout(() => {
      setMessages((prev) => [...prev, replyMsg]);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    sendMessage(name, messageText);
    setMessageText('');
  };

  const quickPrompts = [
    data.projects[0] ? `Tell me about ${data.projects[0].title}` : 'Tell me about your projects',
    'What is your ML & full-stack stack?',
    'Are you open to 2026 internships?',
  ];

  return (
    <section id="contact" className="border-t border-white/[0.06] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
            Let&apos;s Connect
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            A little chat window for visitors.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Message Form */}
          <SpotlightCard delay={0.05} className="p-7">
            <h3 className="font-display text-xl font-bold text-white">Send a message</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Your email address stays private. Visitors and recruiters can leave a query or test quick questions right here.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block text-xs font-medium text-slate-300">
                Name
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or company"
                  className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#080A10] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-300 focus:outline-none transition-colors"
                />
              </label>

              <label className="block text-xs font-medium text-slate-300">
                Message
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="What would you like to discuss?"
                  className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#080A10] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-300 focus:outline-none transition-colors"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:shadow-[0_0_24px_rgba(94,234,212,0.25)] active:scale-[0.98] cursor-pointer"
                >
                  Send message
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </SpotlightCard>

          {/* Right Card: Interactive Conversation */}
          <SpotlightCard delay={0.12} className="p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-white">Conversation</h3>
                <button
                  type="button"
                  onClick={() => setMessages(initialMessages)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 cursor-pointer"
                  title="Reset conversation"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear
                </button>
              </div>

              <div className="mt-4 max-h-64 space-y-2.5 overflow-y-auto rounded-xl border border-white/[0.06] bg-[#080A10]/80 p-4">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className={`rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.sender === 'visitor'
                          ? 'ml-6 border border-teal-300/25 bg-teal-300/10 text-teal-50'
                          : 'mr-6 border border-white/[0.08] bg-[#141824] text-slate-200'
                      }`}
                    >
                      <span className="block text-[11px] font-medium text-slate-400 mb-0.5">
                        {msg.author}
                      </span>
                      {msg.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Quick Recruiter Prompts */}
              <div className="mt-4">
                <p className="text-xs font-medium text-slate-400 mb-2">
                  Quick questions for recruiters:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(name || 'Recruiter', prompt)}
                      className="rounded-lg border border-white/[0.1] bg-white/[0.025] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-teal-300/50 hover:text-white cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              {data.contact.availabilityNote}
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
