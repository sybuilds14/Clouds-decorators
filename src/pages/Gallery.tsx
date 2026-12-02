import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, Ruler, Lightbulb, Layers } from 'lucide-react';
import {
  TrayCeiling,
  BeamCeiling,
  GridCeiling,
  BedroomCoveCeiling,
  StretchCeiling,
  CofferedCeiling,
} from '@/components/CeilingArt';

type Category = 'All' | 'Living Room' | 'Bedroom' | 'Kitchen' | 'Office' | 'Commercial';

type Design = {
  title: string;
  category: Exclude<Category, 'All'>;
  material: string;
  description: string;
  image?: string;
  alt?: string;
  Art: (props: { className?: string; glow?: boolean }) => JSX.Element;
};

const designs: Design[] = [
  {
    title: 'Circular Cove with Soft Lighting',
    category: 'Kitchen',
    material: 'Gypsum + LED',
    description:
      'A rounded centre feature with warm concealed lighting and neatly placed spotlights, bringing a polished finish to this kitchen ceiling.',
    image: '/WhatsApp_Image_2026-12-02_at_10.20.40_PM_(1).jpeg',
    alt: 'Circular false ceiling with warm cove lighting and spotlights above a kitchen',
    Art: TrayCeiling,
  },
  {
    title: 'Layered Living Room Tray',
    category: 'Living Room',
    material: 'Gypsum + LED',
    description:
      'A generous double-layer tray ceiling with a soft perimeter glow and recessed lights, designed to frame the living room beautifully.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.53_PM_(1).jpeg',
    alt: 'Layered white false ceiling with cove lighting in a living room',
    Art: TrayCeiling,
  },
  {
    title: 'Sculpted Feature Ceiling',
    category: 'Living Room',
    material: 'Custom finish',
    description:
      'A bold layered centrepiece with a warm illuminated border, showing how colour, depth and lighting can create a memorable focal point.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.53_PM_(2).jpeg',
    alt: 'Sculpted layered false ceiling with warm lighting and a coloured centre feature',
    Art: TrayCeiling,
  },
  {
    title: 'Bedroom Tray with Fan Lighting',
    category: 'Bedroom',
    material: 'Gypsum + LED',
    description:
      'A clean recessed tray around the fan with evenly spaced spotlights and a soft hidden glow for a calm, finished bedroom.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.54_PM.jpeg',
    alt: 'Recessed tray false ceiling with fan and spotlights in a bedroom',
    Art: BedroomCoveCeiling,
  },
  {
    title: 'Luxury Cove with Feature Light',
    category: 'Living Room',
    material: 'Gypsum + LED',
    description:
      'A deep ceiling recess outlined with warm cove lighting and a statement centre light, adding a premium feel to the room.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.54_PM_(1).jpeg',
    alt: 'Dark layered false ceiling with warm cove lighting and a crystal feature light',
    Art: TrayCeiling,
  },
  {
    title: 'Office Grid with Panel Lights',
    category: 'Office',
    material: 'Mineral fibre grid',
    description:
      'A clean exposed-grid ceiling with integrated LED panel lights — practical, accessible and quick to install for workspaces.',
    Art: GridCeiling,
  },
  {
    title: 'Geometric Coffered Grid',
    category: 'Office',
    material: 'Gypsum + gold accent',
    description:
      'Regular coffered squares with slim gold accent inlays. Adds rhythm and structure to conference rooms and reception areas.',
    Art: CofferedCeiling,
  },
  {
    title: 'Cove Trays for Retail',
    category: 'Commercial',
    material: 'Gypsum',
    description:
      'Bright layered tray coves that spread even light across displays — a favourite for showrooms, clinics and cafes.',
    Art: TrayCeiling,
  },
  {
    title: 'Beam & Spot Combo',
    category: 'Commercial',
    material: 'Gypsum',
    description:
      'Directional beams with focused spots to highlight counters and shelves — functional lighting with a designed look.',
    Art: BeamCeiling,
  },
];

const categories: Category[] = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office', 'Commercial'];

export default function Gallery() {
  const [active, setActive] = useState<Category>('All');

  const visible = useMemo(
    () => (active === 'All' ? designs : designs.filter((d) => d.category === active)),
    [active]
  );

  return (
    <div>
      {/* Page header */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 pb-16 pt-32 text-white lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <span className="anim-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-100 backdrop-blur">
            <LayoutGrid size={13} />
            Our Work
          </span>
          <h1 className="anim-fade-up delay-1 mt-5 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Ceiling design gallery
          </h1>
          <p className="anim-fade-up delay-2 mt-4 max-w-xl text-lg text-brand-100">
            Explore the styles we build — view each design from below, the way
            you&apos;ll see it every day. Every one is customised to your room.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-[72px] z-30 border-b border-brand-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 lg:px-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                active === c
                  ? 'bg-brand-600 text-white shadow-soft'
                  : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="bg-brand-50/50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((d) => (
              <article
                key={d.title}
                className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white"
              >
                <div className="relative h-52 overflow-hidden">
                  {d.image ? (
                    <img
                      src={d.image}
                      alt={d.alt ?? d.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <d.Art
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      glow
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-brand-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {d.category}
                  </span>
                  {d.image && (
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand-800 shadow-sm">
                      Clouds Decorators project
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-brand-900">{d.title}</h3>
                    <span className="flex shrink-0 items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-600">
                      <Layers size={11} />
                      {d.material}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {d.description}
                  </p>
                  <div className="mt-5 flex items-center gap-4 border-t border-brand-100 pt-4 text-xs font-medium text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Ruler size={13} className="text-brand-500" />
                      Custom sized
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Lightbulb size={13} className="text-brand-500" />
                      Lighting included
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="py-16 text-center text-slate-500">
              No designs in this category yet — check back soon.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
            Like one of these?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            We&apos;ll adapt any design to your room&apos;s size, height and
            lighting — and give you a free quote on the spot.
          </p>
          <Link
            to="/#get-quote"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-brand-700"
          >
            Get a Free Quote
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
