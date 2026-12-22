"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { getDict, type Lang } from "@/lib/i18n";
import { sendContacto } from "@/lib/contacto";

export default function ContactFormSection({ lang = 'es' }: { lang?: Lang }) {
  const t = (getDict(lang) as unknown as { contactForm: ContactFormDict }).contactForm;
  const [form, setForm] = useState({ nombre: '', email: '', organizacion: '', asunto: '', mensaje: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handle = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [k]: e.target.value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await sendContacto(form);
      if (res.success) {
        setStatus('sent');
        setForm({ nombre: '', email: '', organizacion: '', asunto: '', mensaje: '' });
      } else {
        setStatus('error');
        setErrorMsg(res.message || t.genericError);
      }
    } catch {
      setStatus('error');
      setErrorMsg(t.networkError);
    }
  };

  return (
    <section id="contacto-form" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t.title} <span className="text-gradient">{t.titleGradient}</span>
            </h2>
            <p className="mt-3 text-muted-foreground">{t.subtitle}</p>
          </div>

          <form onSubmit={onSubmit} className="bg-card border border-border rounded-2xl p-8 shadow-sm space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.fields.name} *</label>
                <input
                  required
                  type="text"
                  value={form.nombre}
                  onChange={handle('nombre')}
                  placeholder={t.placeholders.name}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.fields.email} *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={handle('email')}
                  placeholder={t.placeholders.email}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">{t.fields.org}</label>
              <input
                type="text"
                value={form.organizacion}
                onChange={handle('organizacion')}
                placeholder={t.placeholders.org}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">{t.fields.subject} *</label>
              <select
                required
                value={form.asunto}
                onChange={handle('asunto')}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              >
                <option value="" disabled>{t.subjectPlaceholder}</option>
                {t.subjects.map((s: string) => (<option key={s}>{s}</option>))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">{t.fields.message} *</label>
              <textarea
                required
                rows={5}
                value={form.mensaje}
                onChange={handle('mensaje')}
                placeholder={t.placeholders.message}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none"
              />
            </div>
            {status === 'error' && <p className="text-sm text-red-600">{errorMsg}</p>}
            {status === 'sent' && <p className="text-sm text-emerald-700">{t.success}</p>}
            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {status === 'sending' ? t.sending : status === 'sent' ? t.sent : (<>{t.submit} <Send size={16} /></>)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

type ContactFormDict = {
  badge: string;
  title: string; titleGradient: string;
  subtitle: string;
  fields: { name: string; email: string; org: string; subject: string; message: string };
  placeholders: { name: string; email: string; org: string; message: string };
  subjects: string[];
  subjectPlaceholder: string;
  submit: string; sending: string; sent: string;
  success: string; networkError: string; genericError: string;
};
