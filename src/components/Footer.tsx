import { Activity, ArrowUp, GraduationCap, ShieldCheck } from "lucide-react";

export default function Footer({ onLegal }: { onLegal: (tab: "aviso" | "privacidad" | "cookies") => void }) {
  return (
    <footer className="relative" aria-label="Pie de página">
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
                <li><a href="#soluciones" className="hover:text-emerald-glow">Retos Interactivos Web</a></li>
                <li><a href="#soluciones" className="hover:text-emerald-glow">Pausa Activa Inteligente</a></li>
                <li><a href="#soluciones" className="hover:text-emerald-glow">Control de Aula Docente</a></li>
                <li><a href="#soluciones" className="hover:text-emerald-glow">Chatbot familiar</a></li>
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
