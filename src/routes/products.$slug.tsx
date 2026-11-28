import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Phone } from "lucide-react";
import { useState } from "react";
import { getProduct, PRODUCTS } from "@/lib/products";
import { SITE, WA } from "@/lib/site";
import { ProductCard } from "@/components/site/ProductCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Product not found | SHRII RAM ENTERPRISESZ" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    const title = `${p.name} Supplier in Indore | SHRII RAM ENTERPRISESZ`;
    return {
      meta: [
        { title },
        { name: "description", content: `${p.short} ${p.name} available wholesale & retail in Rau, Indore. Request the latest price.` },
        { property: "og:title", content: title },
        { property: "og:description", content: p.short },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/products/${params.slug}` }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" },
          { "@type": "ListItem", position: 2, name: "Products", item: "/products" },
          { "@type": "ListItem", position: 3, name: p.name, item: `/products/${params.slug}` },
        ] }) }],
    };
  },
  notFoundComponent: () => (
    <div className="container-site py-40 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <Link to="/products" className="mt-6 inline-block font-semibold text-primary">Back to all products</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-40 text-center"><h1 className="text-2xl font-bold">This product didn't load.</h1><Link to="/products" className="mt-6 inline-block text-primary">Back to products</Link></div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const img = p.images[active] ?? p.images[0];
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).concat(PRODUCTS.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 3);
  return (
    <>
      <section className="pt-[104px] pb-20">
        <div className="container-site">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> All products</Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                {img && <img key={img.src} src={img.src} alt={img.alt} fetchPriority="high" className="h-full w-full animate-in fade-in object-cover duration-500" />}
              </div>
              {p.images.length > 1 && (
                <div className="mt-3 flex gap-3">
                  {p.images.map((im, i) => (
                    <button key={im.src} onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} className={cn("size-20 overflow-hidden border-2", i === active ? "border-primary" : "border-transparent opacity-70")}>
                      <img src={im.src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Reveal>
              <p className="eyebrow text-primary">{p.category}</p>
              <h1 className="mt-4 text-4xl font-bold uppercase md:text-5xl">{p.name}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{p.description}</p>
              <h2 className="mt-8 text-sm font-bold uppercase tracking-wider">Applications</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {p.applications.map((a) => <li key={a} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{a}</li>)}
              </ul>
              <div className="mt-8 border border-border bg-secondary p-5">
                <p className="font-display text-xl font-bold">Request Latest Price</p>
                <p className="mt-1 text-sm text-muted-foreground">Sizes, variants and rates depend on availability and quantity. Ask us for current options.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={WA.product(p.name)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp px-6 py-3.5 font-semibold text-primary-foreground hover:opacity-90"><WhatsAppIcon className="size-5" /> Enquire on WhatsApp</a>
                <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 border border-foreground px-6 py-3.5 font-semibold hover:bg-foreground hover:text-background"><Phone className="size-4" /> Call {SITE.phone}</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-secondary py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow text-primary">Quotation</p>
            <h2 className="mt-4 text-3xl font-bold uppercase">Get the best price for {p.name}</h2>
            <p className="mt-4 text-muted-foreground">Share your quantity and delivery location — our team will call you back with a quotation.</p>
          </div>
          <div className="border border-border bg-card p-6 md:p-8"><EnquiryForm kind="quote" defaultProduct={p.name} /></div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-site">
          <h2 className="text-3xl font-bold uppercase">Related products</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.slug} product={r} index={PRODUCTS.indexOf(r)} />)}
          </div>
        </div>
      </section>
    </>
  );
}
