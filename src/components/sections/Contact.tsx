import React, { useState, useEffect, useRef } from 'react';
import { animate, scrambleText } from 'animejs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import {
  Check,
  Send,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../context/LanguageContext';

export const Contact: React.FC = () => {
  const { lang, t } = useLanguage();

  const [selectedTopic, setSelectedTopic] = useState<string>('fullstack');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full-Stack Web Project',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Anime.js scramble refs
  const sectionRef = useRef<HTMLElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  const topicOptions = [
    {
      id: 'fullstack',
      label: lang === 'ID' ? 'Proyek Fullstack Web' : 'Full-Stack Web Project',
      value: 'Full-Stack Web Project (Laravel / React)',
    },
    {
      id: 'architecture',
      label: lang === 'ID' ? 'Audit Arsitektur Sistem' : 'System Architecture Audit',
      value: 'System Architecture & Database Audit',
    },
    {
      id: 'mentoring',
      label: lang === 'ID' ? 'Mentoring & Asistensi' : 'Mentoring / Teaching',
      value: 'Programming Mentoring / Code Review',
    },
    {
      id: 'collaboration',
      label: lang === 'ID' ? 'Peluang Kerja / Karir' : 'Hiring & Collaboration',
      value: 'Career Opportunity / Collaboration',
    },
    {
      id: 'other',
      label: lang === 'ID' ? 'Lainnya' : 'Other',
      value: '',
    },
  ];

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopic(topicId);
    const matched = topicOptions.find((t) => t.id === topicId);
    if (matched) {
      setFormData((prev) => ({ ...prev, subject: matched.value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#C25E3E', '#8B5E3C', '#E2DDD5', '#1E1E1E', '#10B981'],
        });
      } catch (err) {}
    }, 850);
  };

  const runHeaderScramble = () => {
    if (badgeRef.current) {
      animate(badgeRef.current, {
        innerHTML: scrambleText({
          text: t('contact.overline'),
          chars: 'uppercase',
          cursor: '_',
          duration: 1400,
        }),
      });
    }

    if (headingRef.current) {
      animate(headingRef.current, {
        innerHTML: scrambleText({
          text: t('contact.title'),
          chars: 'a-zA-Z0-9 &',
          cursor: true,
          duration: 1800,
        }),
      });
    }

    if (descRef.current) {
      animate(descRef.current, {
        innerHTML: scrambleText({
          text: t('contact.desc'),
          chars: 'a-zA-Z0-9 ',
          cursor: false,
          duration: 1600,
        }),
      });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            runHeaderScramble();
            hasAnimatedRef.current = true;
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hasAnimatedRef.current) {
      runHeaderScramble();
    }
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#FDFBF7] border-t border-[#E2DDD5] scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#E2DDD5]">
          <div className="max-w-2xl">
            {/* Overline Badge */}
            <div
              className="flex items-center gap-2 mb-3 cursor-pointer group w-fit"
              onClick={runHeaderScramble}
              title="Click to replay anime.js scramble"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#C25E3E] group-hover:scale-125 transition-transform" />
              <span
                ref={badgeRef}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#78716C] font-semibold group-hover:text-[#C25E3E] transition-colors"
              >
                {t('contact.overline')}
              </span>
            </div>

            {/* Main Heading */}
            <h2
              ref={headingRef}
              onClick={runHeaderScramble}
              className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1E1E1E] leading-[1.15] tracking-tight cursor-pointer"
            >
              {t('contact.title')}
            </h2>
          </div>

          {/* Description */}
          <div className="mt-4 md:mt-0 max-w-sm">
            <p
              ref={descRef}
              className="text-xs sm:text-sm text-[#78716C] font-mono leading-relaxed"
            >
              {t('contact.desc')}
            </p>
          </div>
        </div>

        {/* Centered Direct Message / Inquiry Form */}
        <div className="max-w-3xl mx-auto">
          <Card className="bg-[#F4F0EA] border-[#E2DDD5] shadow-warm-md rounded-3xl overflow-hidden flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C25E3E] uppercase tracking-wider font-semibold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>{lang === 'ID' ? 'Formulir Transmisi Pesan' : 'Direct Message Form'}</span>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-sans font-bold text-[#1E1E1E]">
                  {lang === 'ID' ? 'Kirim Pesan atau Pertanyaan' : 'Send a Message'}
                </CardTitle>
                <CardDescription className="text-xs text-[#6E6A67] leading-relaxed">
                  {lang === 'ID'
                    ? 'Isi formulir di bawah ini untuk mengirimkan rincian kebutuhan Anda secara langsung.'
                    : 'Fill out the details below and I will review and get back to you promptly.'}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col justify-between">
                {submitted ? (
                  <div className="py-12 text-center flex flex-col items-center justify-center space-y-4 my-auto">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="font-sans text-2xl font-bold text-[#1E1E1E]">
                      {lang === 'ID' ? 'Pesan Berhasil Terkirim!' : 'Transmission Received!'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E6A67] max-w-sm leading-relaxed">
                      {lang === 'ID'
                        ? `Terima kasih atas pesan Anda, ${formData.name || 'Rekan'}. Saya akan segera meninjau dan merespons dalam waktu 1x24 jam.`
                        : `Thank you for reaching out, ${formData.name || 'friend'}. I will review your requirements and reply within one business day.`}
                    </p>
                    <Button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          subject: 'Full-Stack Web Project',
                          message: '',
                        });
                      }}
                      variant="outline"
                      size="sm"
                      className="mt-4 rounded-full text-xs font-mono uppercase tracking-wider bg-[#FDFBF7] text-[#1E1E1E] border-[#E2DDD5] hover:border-[#C25E3E] hover:text-[#C25E3E] cursor-pointer"
                    >
                      <span>{lang === 'ID' ? 'Kirim Pesan Lainnya' : 'Transmit Another Message'}</span>
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
                    {/* Topic Dropdown */}
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-mono uppercase tracking-wider text-[#6E6A67] mb-2 font-semibold"
                      >
                        {lang === 'ID' ? 'Pilih Topik Pembahasan' : 'Select Topic / Domain'}
                      </label>
                      <select
                        id="contact-topic"
                        value={selectedTopic}
                        onChange={(e) => handleSelectTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#E2DDD5] focus:border-[#C25E3E] focus:ring-1 focus:ring-[#C25E3E] focus:outline-none rounded-2xl text-xs font-mono text-[#1E1E1E] cursor-pointer"
                      >
                        {topicOptions.map((topic) => (
                          <option key={topic.id} value={topic.id}>
                            {topic.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-[#6E6A67] mb-1.5 font-semibold">
                          {t('contact.nameLabel')} *
                        </label>
                        <Input
                          required
                          placeholder={lang === 'ID' ? 'contoh: John Doe' : 'e.g. John Doe'}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-[#FDFBF7] border-[#E2DDD5] focus:border-[#C25E3E] focus:ring-1 focus:ring-[#C25E3E] rounded-2xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-[#6E6A67] mb-1.5 font-semibold">
                          {t('contact.emailLabel')} *
                        </label>
                        <Input
                          type="email"
                          required
                          placeholder={lang === 'ID' ? 'contoh: john@company.com' : 'e.g. john@company.com'}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-[#FDFBF7] border-[#E2DDD5] focus:border-[#C25E3E] focus:ring-1 focus:ring-[#C25E3E] rounded-2xl text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#6E6A67] mb-1.5 font-semibold">
                        {lang === 'ID' ? 'Subjek Pesan' : 'Subject'}
                      </label>
                      <Input
                        placeholder={lang === 'ID' ? 'Subjek proyek atau pertanyaan...' : 'Project subject or topic...'}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="bg-[#FDFBF7] border-[#E2DDD5] focus:border-[#C25E3E] focus:ring-1 focus:ring-[#C25E3E] rounded-2xl text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#6E6A67] mb-1.5 font-semibold">
                        {t('contact.messageLabel')} *
                      </label>
                      <Textarea
                        required
                        rows={4}
                        placeholder={
                          lang === 'ID'
                            ? 'Jelaskan tujuan proyek, perkiraan timeline, atau tantangan teknis yang ingin didiskusikan...'
                            : 'Tell me about your project goals, scope, timeline, or engineering challenge...'
                        }
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-[#FDFBF7] border-[#E2DDD5] focus:border-[#C25E3E] focus:ring-1 focus:ring-[#C25E3E] rounded-2xl resize-none text-xs"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      variant="terracotta"
                      size="lg"
                      magnetic={true}
                      className="w-full gap-2 rounded-2xl text-xs font-mono uppercase tracking-wider cursor-pointer mt-2"
                    >
                      {isSubmitting ? (
                        <span>{lang === 'ID' ? 'Mengirimkan...' : 'Transmitting...'}</span>
                      ) : (
                        <>
                          <span>{t('contact.sendBtn')}</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
