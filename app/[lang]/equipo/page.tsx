import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TeamSection from '@/components/TeamSection';
import { getTeam } from '@/lib/cms';
import { getDict, type Lang } from '@/lib/i18n';
import { Users, Globe2, Target, Award, CheckCircle2 } from 'lucide-react';

const STATS_VALUES = ['15+', '200+', '12', '50M€+'];

export default async function EquipoPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = lang as Lang;
  const t = getDict(l).equipoPage;
  const team = await getTeam();

  const PILLARS = [
    { icon: Target, title: t.pillars[0].title, text: t.pillars[0].text },
    { icon: Globe2, title: t.pillars[1].title, text: t.pillars[1].text },
    { icon: Award,  title: t.pillars[2].title, text: t.pillars[2].text },
  ];

  return (
    <div className='min-h-screen bg-background'>
      <Navbar lang={l} />
      <main>
        <section className='pt-32 pb-16 bg-section-gradient relative overflow-hidden'>
          <div className='absolute inset-0 pointer-events-none'>
            <div className='absolute top-20 right-1/4 w-80 h-80 bg-accent/6 rounded-full blur-3xl' />
            <div className='absolute bottom-0 left-1/4 w-64 h-64 bg-finnova-mid/5 rounded-full blur-3xl' />
          </div>
          <div className='container mx-auto px-4 text-center relative'>
            <div className='flex items-center justify-center gap-3 mb-4'>
              <div className='h-px w-12 bg-accent' />
              <span className='text-accent font-semibold text-sm tracking-widest uppercase'>{t.badge}</span>
              <div className='h-px w-12 bg-accent' />
            </div>
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6'>
              {t.title} <span className='text-gradient'>{t.titleGradient}</span>
            </h1>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>{t.subtitle}</p>
          </div>
        </section>

        <section className='py-12 border-y border-border/30 bg-card/30'>
          <div className='container mx-auto px-4'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6 text-center'>
              {STATS_VALUES.map((val, i) => (
                <div key={i} className='space-y-1'>
                  <p className='text-3xl md:text-4xl font-bold text-accent'>{val}</p>
                  <p className='text-sm text-muted-foreground'>{t.stats[i]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='py-20 bg-background'>
          <div className='container mx-auto px-4'>
            <div className='text-center mb-12'>
              <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-3'>{t.quienes}</h2>
              <p className='text-muted-foreground max-w-xl mx-auto'>{t.quienesDesc}</p>
            </div>
            <div className='grid md:grid-cols-3 gap-6'>
              {PILLARS.map((p) => (
                <div key={p.title} className='bg-card border border-border/40 rounded-2xl p-7 hover:shadow-card-hover transition-shadow duration-300'>
                  <div className='w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4'>
                    <p.icon className='w-6 h-6 text-accent' />
                  </div>
                  <h3 className='font-bold text-foreground text-lg mb-2'>{p.title}</h3>
                  <p className='text-muted-foreground text-sm leading-relaxed'>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='py-16 bg-section-gradient'>
          <div className='container mx-auto px-4'>
            <div className='grid md:grid-cols-2 gap-10 items-center'>
              <div>
                <div className='flex items-center gap-3 mb-4'>
                  <div className='h-px w-8 bg-accent' />
                  <span className='text-accent font-semibold text-sm tracking-widest uppercase'>{t.valuesTitle}</span>
                </div>
                <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-4'>{t.valuesSubtitle}</h2>
                <p className='text-muted-foreground leading-relaxed'>{t.valuesDesc}</p>
              </div>
              <ul className='grid sm:grid-cols-2 gap-3'>
                {t.values.map((v) => (
                  <li key={v} className='flex items-start gap-2.5'>
                    <CheckCircle2 className='w-4 h-4 text-accent mt-0.5 shrink-0' />
                    <span className='text-sm text-foreground/80'>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <TeamSection members={team} />
      </main>
      <Footer lang={l} />
    </div>
  );
}
