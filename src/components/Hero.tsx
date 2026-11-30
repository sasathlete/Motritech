import { motion } from "framer-motion";
import { ArrowRight, BookOpenText, Download, ShieldCheck, FlaskConical, Sparkles, Play, Pause, Zap, HeartPulse } from "lucide-react";
import { useEffect, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as any } }),
};

export default function Hero({ onDownload }: { onDownload: () => void }) {
  const [liveCount, setLiveCount] = useState(142);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setLiveCount((c) => Math.max(90, Math.min(220, c + Math.round((Math.random() - 0.45) * 8))));
    }, 2200);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="inicio" className="relative overflow-hidden pt-[132px] md:pt-[148px] pb-10 md:pb-16" aria-label="Inicio">
      {/* soft background washes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-mint blur-[1px] opacity-70" style={{ background: "radial-gradient(circle, #E6F4EC 0%, transparent 68%)" }} />
        <div className="absolute top-[40%] left-[-12%] h-[520px] w-[520px] rounded-full opacity-60" style={{ background: "radial-gradient(circle, #F3EFD8 0%, transparent 70%)" }} />
        <div className="absolute inset-0 bg-dots opacity-[0.35] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* LEFT */}
        <div className="max-w-2xl">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold shadow-sm">
              <FlaskConical className="h-3.5 w-3.5 text-emerald-glow" />
              Proyecto de investigación · 4º CCAFD
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-medium text-white">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime-pop" />
              {liveCount} activos ahora
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="font-display mt-6 text-[clamp(2.3rem,5.6vw,4.1rem)] font-extrabold leading-[1.03] tracking-tight text-ink">
            Transformando el tiempo de pantalla en{" "}
            <span className="relative inline-block">
              <span className="relative z-10 italic text-moss">movimiento</span>
              <svg aria-hidden className="absolute -bottom-2 left-0 z-0 w-full" viewBox="0 0 300 20" preserveAspectRatio="none">
                <path d="M4 14 C 80 6, 200 6, 296 12" stroke="#D8FF3D" strokeWidth="10" strokeLinecap="round" fill="none" />
              </svg>
            </span>{" "}
            y desarrollo motriz para los más jóvenes.
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mt-6 max-w-xl text-[16.5px] md:text-lg leading-relaxed text-muted-ink">
            Proyecto de investigación de 4º de Ciencias de la Actividad Física y del Deporte sobre el impacto de la tecnología en la <strong className="font-semibold text-ink">motricidad infantil</strong>. Ciencia, juego y datos abiertos para mover a la próxima generación.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onDownload}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[15px] font-semibold text-white shadow-soft transition-all hover:bg-moss hover:shadow-pop hover:-translate-y-0.5"
            >
              <Download className="h-4.5 w-4.5 h-5 w-5" />
              Descargar App & Extensión
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#proyecto"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/12 bg-white px-7 py-4 text-[15px] font-semibold text-ink transition-all hover:border-ink/25 hover:bg-cream hover:-translate-y-0.5"
            >
              <BookOpenText className="h-5 w-5 text-emerald-glow" />
              Conoce el TFG
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-muted-ink">
            <span className="flex items-center gap-2">
              <span className="flex -space-x-2">
                {["CL", "SV", "MT", "JR"].map((t, i) => (
                  <span key={t} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-paper text-[10px] font-bold text-white ${["bg-moss", "bg-emerald-glow", "bg-ink", "bg-[#7A9E4D]"][i]}`}>{t}</span>
                ))}
              </span>
              <span><strong className="text-ink">12 colegios</strong> en muestra piloto</span>
            </span>
            <span className="hidden sm:block h-4 w-px bg-ink/15" />
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-glow" /> RGPD · Menores protegidos</span>
            <span className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-emerald-glow" /> 100% Open Data agregado</span>
          </motion.div>
        </div>

        {/* RIGHT — photo composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-soft">
            <img
              src="https://images.pexels.com/photos/5275308/pexels-photo-5275308.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Dos niñas saltando y jugando en el patio del colegio"
              className="aspect-[4/4.4] sm:aspect-[4/3.6] w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            {/* bottom overlay bar */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-white/92 p-3 pl-4 shadow-card backdrop-blur-xl" style={{ background: "rgba(255,255,255,0.94)" }}>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPaused(!paused)}
                  aria-label={paused ? "Reanudar" : "Pausar"}
                  className="grid h-11 w-11 place-items-center rounded-full bg-ink text-lime-pop transition hover:bg-moss"
                >
                  {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
                </button>
                <div>
                  <p className="text-[13px] font-bold leading-tight">Pausa activa · 3 min</p>
                  <p className="text-[12px] text-muted-ink">{paused ? "En pausa — respira" : "Saltos + equilibrio en curso…"}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-[12px] font-bold text-moss">
                <Zap className="h-3.5 w-3.5" /> +12 XP
              </div>
            </div>
          </div>

          {/* floating card top */}
          <div className="absolute -left-3 sm:-left-8 top-6 animate-float rounded-2xl border border-ink/10 bg-white/95 p-4 shadow-card backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-moss"><HeartPulse className="h-5 w-5" /></span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-ink">Actividad media</p>
                <p className="font-display text-xl font-extrabold">48 <span className="text-[13px] font-semibold text-muted-ink">min/día</span></p>
              </div>
            </div>
            <div className="mt-2.5 flex gap-1">
              {[38, 52, 44, 68, 58, 78, 92].map((h, i) => (
                <span key={i} className={`w-5 rounded-full ${i === 6 ? "bg-emerald-glow" : "bg-mint-deep"}`} style={{ height: `${h * 0.45}px` }} />
              ))}
            </div>
          </div>

          {/* floating badge bottom */}
          <div className="absolute -right-2 sm:-right-6 bottom-24 animate-float-delayed rounded-2xl bg-ink p-4 text-white shadow-soft">
            <p className="text-[11px] font-medium uppercase tracking-widest text-white/60">Equilibrio</p>
            <p className="font-display text-2xl font-extrabold text-lime-pop">+18%</p>
            <p className="text-[12px] text-white/70">tras 8 semanas</p>
          </div>
        </motion.div>
      </div>

      {/* stats strip */}
      <div className="relative mx-auto mt-12 md:mt-16 max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card">
          {[
            { v: "4,2 h", l: "pantalla recreativa / día (8–12 años)", s: "Muestra piloto TFG" },
            { v: "63 %", l: "no alcanza 60 min de actividad diaria", s: "OMS recomienda 60 min" },
            { v: "-31 %", l: "precisión en lanzamientos vs 2015", s: "Test motor basal" },
            { v: "×2,4", l: "más pausas activas con MotriTech", s: "Grupo intervención" },
          ].map((s, i) => (
            <div key={i} className={`p-6 md:p-7 ${i !== 0 ? "border-l border-stone-line" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-stone-line max-lg:[&:nth-child(3)]:border-l-0" : ""}`}>
              <p className="font-display text-3xl md:text-[34px] font-extrabold tracking-tight">{s.v}</p>
              <p className="mt-1.5 text-[13.5px] leading-snug font-medium">{s.l}</p>
              <p className="mt-1 text-[11.5px] uppercase tracking-wider text-muted-ink">{s.s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
