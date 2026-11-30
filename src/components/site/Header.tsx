import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/terracotta-studio", label: "Terracotta Studio" },
  { to: "/projects", label: "Projects" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/display-yard", label: "Display Yard" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-background/70 backdrop-blur-sm")}>
      <motion.div style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary" />
      <div className="container-site flex h-18 items-center justify-between gap-4 py-3">
        <Link to="/" aria-label="Shrii Ram Enterprisesz home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {NAV.map((n) => n.to === "/products" ? (
            <div key={n.to} className="relative" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
              <div className="flex items-center gap-1">
                <Link to="/products" className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground data-[status=active]:text-primary" onClick={() => setMenu(false)}>Products</Link>
                <button aria-label="Show product categories" aria-expanded={menu} onClick={() => setMenu((v) => !v)} className="text-foreground/60 hover:text-foreground"><ChevronDown className={cn("size-4 transition-transform", menu && "rotate-180")} /></button>
              </div>
              {menu && (
                <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-4">
                  <div className="grid grid-cols-2 gap-1 border border-border bg-background p-3 shadow-elegant">
                    {PRODUCTS.map((p) => (
                      <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} onClick={() => setMenu(false)} className="block px-3 py-2.5 hover:bg-secondary">
                        <span className="block text-sm font-semibold">{p.name}</span>
                        <span className="block text-xs text-muted-foreground">{p.category}</span>
                      </Link>
                    ))}
                    <Link to="/products" onClick={() => setMenu(false)} className="col-span-2 mt-1 bg-secondary px-3 py-2.5 text-sm font-semibold text-primary">View full catalogue →</Link>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="relative text-sm font-medium text-foreground/75 transition-colors hover:text-foreground data-[status=active]:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-foreground hover:text-primary">
            <Phone className="size-4" /> Call Now
          </a>
          <Link to="/contact" hash="quote" className="bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-ink active:scale-[0.98]">
            Get a Quote
          </Link>
        </div>
        <button className="relative grid size-11 place-items-center xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className={cn("absolute h-0.5 w-6 bg-foreground transition-transform duration-300", open ? "rotate-45" : "-translate-y-2")} />
          <span className={cn("absolute h-0.5 w-6 bg-foreground transition-opacity duration-300", open && "opacity-0")} />
          <span className={cn("absolute h-0.5 w-6 bg-foreground transition-transform duration-300", open ? "-rotate-45" : "translate-y-2")} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-ink px-6 pb-10 pt-6 xl:hidden">
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }} className="border-b border-ink-foreground/10">
                  <div className="flex items-center justify-between">
                    <Link to={n.to} onClick={() => setOpen(false)} className="block flex-1 py-4 font-display text-2xl font-semibold text-ink-foreground">
                      {n.label}
                    </Link>
                    {n.to === "/products" && (
                      <button aria-label="Show product categories" aria-expanded={mobileProducts} onClick={() => setMobileProducts((v) => !v)} className="grid size-11 place-items-center text-ink-foreground">
                        <ChevronDown className={cn("size-6 transition-transform", mobileProducts && "rotate-180")} />
                      </button>
                    )}
                  </div>
                  {n.to === "/products" && mobileProducts && (
                    <div className="grid gap-1 pb-4 pl-3">
                      {PRODUCTS.map((p) => (
                        <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} onClick={() => setOpen(false)} className="py-2 text-base text-ink-muted hover:text-ink-foreground">{p.name}</Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="mt-8 grid gap-3">
              <a href={`tel:${SITE.phoneRaw}`} className="flex items-center justify-center gap-2 border border-ink-foreground/30 py-3.5 font-semibold text-ink-foreground"><Phone className="size-4" /> Call {SITE.phone}</a>
              <Link to="/contact" hash="quote" onClick={() => setOpen(false)} className="bg-primary py-3.5 text-center font-semibold text-primary-foreground">Get a Quote</Link>
            </div>
            <button onClick={() => setOpen(false)} className="sr-only"><X /> Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
