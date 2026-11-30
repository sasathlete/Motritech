import { Activity, ArrowUp, ArrowUpRight, GraduationCap, ShieldCheck, Mail } from "lucide-react";

export default function Footer({ onLegal }: { onLegal: (tab: "aviso" | "privacidad" | "cookies") => void }) {
  return (
    <footer className="relative" aria-label="Pie de página">
      {/* priority CTA */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 pb-6">
        <div className="relative overflow-hidden rounded-[28px] bg-moss px-7 py-10 md:p-14 text-white shadow-soft">
          <div aria-hidden className="absolute inset-0 bg-dots-light opacity-40" />
          <div aria-hidden className="absolute -right-20 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{ background: "#D8FF3D" }} />
          <div className="relative flex flex-col lg:flex-row lg:items-center gap-8 lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-lime-pop">CTA prioritario · Plazas limitadas</p>
              <h2 className="font-display mt-3 text-[clamp(1.7rem,4vw,2.7rem)] font-extrabold leading-tight">
                Suma tu centro a la muestra y mueve a tu alumnado desde la primera semana.
              </h2>
              <p className="mt-3 text-white/70 leading-relaxed">Incorporación guiada en 7 días. Sin coste, sin permanencia y con informe motor incluido.</p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a href="#colegios" className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime-pop px-8 py-4 text-[15px] font-extrabold text-ink transition hover:brightness-105 hover:-translate-y-0.5">
                Quiero participar <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="mailto:hola@motritech.es" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-[14px] font-bold transition hover:bg-white/10">
                <Mail className="h-4 w-4" /> hola@motritech.es
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-line bg-white">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <a href="#inicio" className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-lime-pop"><Activity className="h-5 w-5" strokeWidth={2.5} /></span>
                <span className="font-display text-xl font-extrabold">Motri<span className="text-emerald-glow">Tech</span></span>
              </a>
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-muted-ink">
                Investigación universitaria que convierte el tiempo de pantalla en desarrollo motriz. Rigurosa, lúdica y abierta.
              </p>
              <div className="mt-5 flex items-start gap-3 rounded-2xl bg-cream/70 p-4 text-[12.5px] leading-relaxed text-muted-ink">
                <GraduationCap className="h-5 w-5 shrink-0 text-moss" />
                <span>
                  <strong className="text-ink">Facultad de Ciencias de la Actividad Física y del Deporte.</strong><br />
                  Trabajo de Fin de Grado · Proyecto académico sin ánimo de lucro. Tutorización y tribunal conforme a normativa universitaria.
                </span>
              </div>
            </div>

            <nav aria-label="Proyecto">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-muted-ink">Proyecto</p>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium">
                <li><a href="#proyecto" className="hover:text-emerald-glow">El problema y el TFG</a></li>
                <li><a href="#proyecto" className="hover:text-emerald-glow">Metodología</a></li>
                <li><a href="#colegios" className="hover:text-emerald-glow">Participa como colegio</a></li>
                <li><a href="#colegios" className="hover:text-emerald-glow">Participa como familia</a></li>
              </ul>
            </nav>

            <nav aria-label="Soluciones">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-muted-ink">Soluciones</p>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium">
                <li><a href="#soluciones" className="hover:text-emerald-glow">App de retos motrices</a></li>
                <li><a href="#soluciones" className="hover:text-emerald-glow">Extensión de pausas activas</a></li>
                <li><a href="#soluciones" className="hover:text-emerald-glow">Tótem escolar</a></li>
                <li><a href="#soluciones" className="hover:text-emerald-glow">Chatbot familiar</a></li>
                <li><a href="#open-data" className="hover:text-emerald-glow">API Open Data</a></li>
              </ul>
            </nav>

            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-muted-ink">Legal y confianza</p>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium">
                <li><button onClick={() => onLegal("aviso")} className="hover:text-emerald-glow">Aviso legal</button></li>
                <li><button onClick={() => onLegal("privacidad")} className="hover:text-emerald-glow">Política de privacidad</button></li>
                <li><button onClick={() => onLegal("cookies")} className="hover:text-emerald-glow">Política de cookies</button></li>
                <li><button onClick={() => onLegal("cookies")} className="hover:text-emerald-glow">Configurar cookies</button></li>
              </ul>
              <p className="mt-5 flex items-start gap-2 rounded-2xl border border-emerald-glow/25 bg-mint/60 p-3.5 text-[12px] leading-relaxed text-moss">
                <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0" />
                Menores primero: sin publicidad, sin perfiles comerciales y con consentimiento parental verificable.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-line pt-6 text-[12.5px] text-muted-ink">
            <p>© 2026 MotriTech · Proyecto académico de investigación. Contenido divulgativo, no sustituye consejo médico o educativo profesional.</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group flex items-center gap-2 rounded-full border border-stone-line px-4 py-2 font-semibold transition hover:border-ink" aria-label="Volver arriba">
              Arriba <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
