import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Ruler,
  Sparkles,
  ShieldCheck,
  Clock,
  Home as HomeIcon,
  Building2,
  Store,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

const services = [
  {
    icon: HomeIcon,
    title: 'Gypsum Ceilings',
    text: 'Smooth, seamless boards shaped into trays, layers and drops — the cleanest finish for living rooms and bedrooms.',
  },
  {
    icon: Building2,
    title: 'PVC & Panel Ceilings',
    text: 'Durable, low-maintenance PVC panels for kitchens, bathrooms and commercial spaces with a neat, modern finish.',
  },
  {
    icon: Store,
    title: 'Grid Ceilings',
    text: 'Practical mineral-fibre grid ceilings with panel lights for offices, shops, clinics and showrooms.',
  },
  {
    icon: Sparkles,
    title: 'Cove & LED Lighting',
    text: 'Hidden cove strips, profile lights and spotlights planned alongside your ceiling for a glowing finish.',
  },
  {
    icon: Ruler,
    title: 'Design Consultation',
    text: 'Free site visit, measurement and 3D-style design suggestions matched to your room and budget.',
  },
];

const process = [
  {
    step: '01',
    title: 'Free Site Visit',
    text: 'We measure your space, discuss styles and share design options with clear pricing.',
  },
  {
    step: '02',
    title: 'Design & Quote',
    text: 'You choose a design and lighting plan. We confirm materials, timeline and final quote.',
  },
  {
    step: '03',
    title: 'Clean Installation',
    text: 'Our crew completes framing, boarding, finishing and painting — on schedule and dust-managed.',
  },
  {
    step: '04',
    title: 'Final Walkthrough',
    text: 'We inspect every joint and light with you, then walk you through the finished space before handover.',
  },
];

const stats = [
  { value: '500+', label: 'Ceilings Completed' },
  { value: '15 yrs', label: 'Experience' },
  { value: '4.8★', label: 'Customer Rating' },
  { value: 'FREE', label: 'Site Visit & Quote' },
];

const highlights = [
  { icon: ShieldCheck, label: 'Insured, trained crew' },
  { icon: Clock, label: 'On-time completion' },
  { icon: Sparkles, label: 'Premium finishes' },
];

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      message: form.message.trim(),
    });
    if (error) {
      setErrorMsg('Something went wrong while sending. Please call us instead.');
      setStatus('error');
      return;
    }
    setStatus('sent');
    setForm({ name: '', phone: '', email: '', message: '' });
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 pb-20 pt-32 text-white lg:pb-28 lg:pt-40">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.25) 0, transparent 45%)',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="anim-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-100 backdrop-blur">
              <Sparkles size={13} />
              False Ceiling Specialists
            </span>
            <h1 className="anim-fade-up delay-1 mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Ceilings that lift the whole room.
            </h1>
            <p className="anim-fade-up delay-2 mt-5 max-w-lg text-lg leading-relaxed text-brand-100">
              Clouds Decorators designs and installs gypsum, PVC, panel and grid
              false ceilings with designer lighting — for homes, offices and shops.
            </p>
            <div className="anim-fade-up delay-3 mt-8 flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="group flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-700 transition-all hover:bg-brand-50 hover:shadow-lg"
              >
                View Our Designs
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#get-quote"
                className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Get a Free Quote
              </a>
            </div>
            <ul className="anim-fade-up delay-4 mt-10 flex flex-wrap gap-x-7 gap-y-3">
              {highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-2 text-sm text-brand-100">
                  <h.icon size={16} className="text-brand-200" />
                  {h.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="anim-fade-up delay-2 relative">
            <div className="anim-float rounded-3xl bg-white/10 p-3 backdrop-blur-sm shadow-2xl ring-1 ring-white/20">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/WhatsApp_Image_2026-12-02_at_10.45.53_PM_(1).jpeg"
                  alt="Layered false ceiling with cove lighting in a finished living room"
                  className="h-[340px] w-full object-cover sm:h-[390px]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/85 to-transparent px-5 pb-5 pt-16">
                  <p className="text-sm font-bold text-white">Layered tray ceiling with cove lighting</p>
                  <p className="mt-1 text-xs text-brand-100">A Clouds Decorators project</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 text-brand-900 shadow-soft">
              <p className="text-2xl font-extrabold text-brand-600">500+</p>
              <p className="text-xs font-semibold text-brand-700">ceilings installed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-brand-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 text-center md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold text-brand-600">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-brand-50/60 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-500">
              What We Do
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
              Every type of false ceiling, done right
            </h2>
            <p className="mt-4 text-slate-600">
              From a single bedroom to a full office floor — one team, one clean finish.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="card-lift rounded-2xl border border-brand-100 bg-white p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <s.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-500">
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
              Simple from first call to final coat
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                <span className="text-4xl font-extrabold text-brand-200">{p.step}</span>
                <h3 className="mt-2 text-lg font-bold text-brand-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
                {i < process.length - 1 && (
                  <div className="absolute right-0 top-6 hidden h-px w-6 bg-brand-200 lg:block" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
            >
              Browse Ceiling Designs
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact / Quote */}
      <section id="get-quote" className="scroll-mt-20 bg-brand-900 py-20 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-300">
              Free Quote
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tell us about your space
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-brand-100">
              Share a few details and we&apos;ll call you back with design ideas
              and an estimate. Site visits are free within the city.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <a href="tel:+919841404518" className="flex items-center gap-3 text-brand-100 transition-colors hover:text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <Phone size={16} />
                </span>
                +91 98414 04518
              </a>
              <a href="mailto:cloudsdecorators@gmail.com" className="flex items-center gap-3 text-brand-100 transition-colors hover:text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <Mail size={16} />
                </span>
                cloudsdecorators@gmail.com
              </a>
              <p className="flex items-start gap-3 text-brand-100">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <MapPin size={16} />
                </span>
                <span className="pt-2">No: 1, Kulasekran Street, Devaraj Nagar, Saligramam, Chennai - 600093</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-7 text-ink shadow-2xl sm:p-9">
            {status === 'sent' ? (
              <div className="py-8 text-center">
                <CheckCircle2 size={48} className="mx-auto text-green-500" />
                <h3 className="mt-4 text-xl font-bold text-brand-900">Thank you!</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Your enquiry has reached us. We&apos;ll call you back within one working day.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-semibold text-brand-600 hover:underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wide text-brand-800">
                      Name *
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-brand-800">
                      Phone *
                    </label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="Phone number"
                      className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-brand-800">
                    Email (optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wide text-brand-800">
                    About your space *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="e.g. 14x12 ft living room, interested in a tray ceiling with cove lighting"
                    className="mt-1.5 w-full resize-none rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:bg-white"
                  />
                </div>
                {status === 'error' && (
                  <p className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle size={16} />
                    {errorMsg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
                >
                  {status === 'sending' && <Loader2 size={16} className="animate-spin" />}
                  {status === 'sending' ? 'Sending...' : 'Request Free Quote'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

