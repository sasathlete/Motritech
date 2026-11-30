import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Menu, X, ArrowUpRight, LayoutDashboard } from "lucide-react";
import { cn } from "../utils/cn";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "El Proyecto", href: "#proyecto" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Colegios", href: "#colegios" },
  { label: "Open Data", href: "#open-data" },
];

export default function Header({ onDashboard }: { onDashboard: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-white">
        Saltar al contenido
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "bg-paper/85 backdrop-blur-xl border-b border-stone-line/80 shadow-[0_8px_30px_-18px_rgba(12,18,16,0.25)]" : "bg-transparent border-b border-transparent"
        )}
      >
        {/* top micro-bar */}
        <div className="hidden md:block bg-ink text-white/90">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-[12px] tracking-wide">
            <p className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-pop opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-pop" />
              </span>
              Red viva · <strong className="font-semibold text-lime-pop">1.284</strong> menores en movimiento esta semana
            </p>
            <p className="text-white/60">TFG · 4º CC. Actividad Física y del Deporte · Datos agregados y anonimizados</p>
          </div>
        </div>

        <nav aria-label="Navegación principal" className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 py-3.5">
          <a href="#inicio" className="group flex items-center gap-3" aria-label="MotriTech — inicio">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-lime-pop shadow-card transition-transform group-hover:-rotate-6 group-hover:scale-105">
              <Activity className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="leading-none">
              <span className="font-display block text-[19px] font-800 font-extrabold tracking-tight">Motri<span className="text-emerald-glow">Tech</span></span>
              <span className="block text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-ink">Move · Play · Grow</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-stone-line bg-white/70 p-1.5 backdrop-blur">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setActive(l.label)}
                  className={cn(
                    "block rounded-full px-4 py-2 text-[13.5px] font-medium transition-all",
                    active === l.label ? "bg-ink text-white shadow" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={onDashboard}
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-semibold text-moss hover:bg-mint transition-all"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Dashboard
              </button>
            </li>
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#colegios"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all hover:bg-moss hover:shadow-pop"
            >
              Únete al estudio
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-stone-line bg-white"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-b border-stone-line bg-paper/95 backdrop-blur-xl"
            >
              <ul className="space-y-1 px-5 py-4">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium hover:bg-white border border-transparent hover:border-stone-line"
                    >
                      {l.label}
                      <ArrowUpRight className="h-4 w-4 text-muted-ink" />
                    </a>
                  </li>
                ))}
                <li className="grid gap-2 pt-2">
                  <button onClick={() => { setOpen(false); onDashboard(); }} className="flex items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold">
                    <LayoutDashboard className="h-4 w-4" /> Acceso Dashboard
                  </button>
                  <a href="#colegios" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
                    Únete al estudio <ArrowUpRight className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
