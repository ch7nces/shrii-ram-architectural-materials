import { motion } from "framer-motion";
import { Award, BadgeIndianRupee, Boxes, Hammer, Eye, Headset, MapPin, Navigation, MessageSquareQuote } from "lucide-react";
import yard from "@/assets/yard_storefront.jpg.asset.json";
import jali from "@/assets/terracotta_jali_stock.jpg.asset.json";
import { SITE, WA } from "@/lib/site";
import { Counter } from "./Counter";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal, ImageReveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Stats() {
  const items = [
    { n: <Counter to={SITE.years} suffix="+" />, l: "Years of Experience" },
    { n: <Counter to={SITE.sites} suffix="+" />, l: "Successfully Completed Sites" },
    { n: <Counter to={10} />, l: "Product Categories" },
    { n: "W+R", l: "Wholesale & Retail Supply" },
  ];
  return (
    <section className="border-b border-border bg-background">
      <div className="container-site grid grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.l} delay={i * 0.08} className="border-border py-12 pr-4 even:pl-6 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:even:pl-8">
            <p className="font-display text-5xl font-extrabold text-primary md:text-6xl">{it.n}</p>
            <p className="mt-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">{it.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export const FEATURES = [
  { icon: Award, t: "Premium Quality", d: "Carefully selected materials that meet the standards your project deserves." },
  { icon: BadgeIndianRupee, t: "Competitive Prices", d: "Fair, market-aligned rates with the best quotation for your quantity." },
  { icon: Boxes, t: "Wholesale & Retail Supply", d: "From a single home to large sites — we supply the quantity you need." },
  { icon: Hammer, t: "Expert Installation Services", d: "Skilled installation support so materials perform as intended." },
  { icon: Eye, t: "Live Product Display Yard", d: "See, touch and compare materials in person at Rau, Indore." },
  { icon: Headset, t: "Experienced Business Support", d: "12+ years of guidance to help you choose the right material." },
];

export function WhyChoose({ asH1 = false }: { asH1?: boolean }) {
  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SectionHeading light as={asH1 ? "h1" : "h2"} eyebrow="Why choose us" title="More than materials. A commitment to quality." />
          <Reveal><p className="font-serif text-2xl italic leading-snug text-sandstone md:text-3xl">“See, Touch & Experience Quality Before Buying!”</p></Reveal>
        </div>
        <div className="mt-16 grid gap-px bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.t} delay={(i % 3) * 0.08} className="group bg-ink p-8 transition-colors duration-500 hover:bg-slate md:p-10">
              <f.icon className="size-9 text-gold transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
              <h3 className="mt-6 text-xl font-semibold text-ink-foreground">{f.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DisplayYard({ withForm = true }: { withForm?: boolean }) {
  return (
    <section className="py-24 md:py-32" id="visit">
      <div className="container-site grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Display yard" title="Don't just see the quality. Experience it." intro="Visit our display yard to explore materials in person, compare products and make confident decisions for your next project." />
          <div className="mt-8 grid grid-cols-2 gap-3">
            <ImageReveal src={yard.url} alt="Shrii Ram Enterprisesz showroom front on A.B. Road, Rau" className="aspect-[4/5]" />
            <ImageReveal src={jali.url} alt="Terracotta jali stock at the display yard" className="mt-10 aspect-[4/5]" />
          </div>
          <div className="mt-8 flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" />
            <p className="font-medium">{SITE.fullAddress}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-semibold text-ink-foreground hover:bg-primary"><Navigation className="size-4" /> Get Directions</a>
            <a href={WA.visit} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-foreground px-6 py-3.5 font-semibold hover:bg-foreground hover:text-background"><WhatsAppIcon className="size-4" /> Schedule on WhatsApp</a>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="aspect-[4/3] overflow-hidden border border-border">
            <iframe title="Map to Shrii Ram Enterprisesz" src={SITE.mapsEmbed} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          {withForm && (
            <div className="border border-border bg-card p-6 md:p-8">
              <h3 className="text-2xl font-bold">Plan your visit</h3>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">Tell us when you'd like to come and what you want to see.</p>
              <EnquiryForm kind="visit" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function QuickActions() {
  const a = [
    { k: "Catalogue", d: "Browse our full WhatsApp product catalogue.", href: SITE.catalogueUrl },
    { k: "Price", d: "Request the latest quotation for your project.", href: WA.price },
    { k: "Visit", d: "Schedule a visit to our display yard.", href: WA.visit },
  ];
  return (
    <div className="grid gap-px bg-border sm:grid-cols-3">
      {a.map((x, i) => (
        <motion.a key={x.k} href={x.href} target="_blank" rel="noopener noreferrer" whileHover={{ y: -4 }}
          className="group flex flex-col gap-3 bg-card p-7">
          <span className="flex items-center justify-between">
            <span className="font-display text-sm font-bold tracking-[0.25em] text-primary">0{i + 1} — {x.k.toUpperCase()}</span>
            <WhatsAppIcon className="size-5 text-whatsapp" />
          </span>
          <span className="text-muted-foreground">{x.d}</span>
        </motion.a>
      ))}
    </div>
  );
}

/** Real testimonials only. Add approved quotes here; until then an honest invitation is shown. */
export const TESTIMONIALS: { quote: string; name: string; place: string }[] = [];

export function Testimonials() {
  return (
    <section className="bg-secondary py-24 md:py-28">
      <div className="container-site">
        <SectionHeading center eyebrow="Client voices" title="Built on trust, site after site." />
        {TESTIMONIALS.length === 0 ? (
          <Reveal className="mx-auto mt-12 max-w-2xl border border-border bg-card p-10 text-center">
            <MessageSquareQuote className="mx-auto size-10 text-primary" strokeWidth={1.4} />
            <p className="mt-5 font-serif text-xl italic">Worked with us on your project? We'd love to hear about it.</p>
            <a href={WA.general.replace(/text=[^&]*/, `text=${encodeURIComponent("Hello Shrii Ram Enterprisesz, I would like to share feedback about your materials and service.")}`)}
              target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              <WhatsAppIcon className="size-4" /> Share your feedback
            </a>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="border border-border bg-card p-8">
                <blockquote className="font-serif text-lg italic">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm font-semibold">{t.name} · <span className="text-muted-foreground">{t.place}</span></figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

