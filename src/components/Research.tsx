import { motion } from "framer-motion";
import { ArrowUpFromLine, RotateCw, Target, Footprints, Microscope, Users, Timer, ChartBar as BarChart3, ArrowRight, Info } from "lucide-react";
import { useState } from "react";

const skills = [
  {
    icon: ArrowUpFromLine,
    name: "Saltos",
    tag: "Locomoción",
    impact: 85,
    level: "Prioridad alta",
    desc: "Impulso y recepción bilateral. El sedentarismo prolongado reduce la potencia de tren inferior y la coordinación dinámica.",
    color: "bg-[#0FA47A]",
    light: "bg-mint",
  },
  {
    icon: RotateCw,
    name: "Giros",
    tag: "Control corporal",
    impact: 90,
    level: "Prioridad alta",
    desc: "Orientación espacial y estimulación vestibular, fundamentales entre los 6 y 12 años y ausentes frente a pantallas.",
    color: "bg-[#0E3B2E]",
    light: "bg-mint",
  },
  {
    icon: Target,
    name: "Lanzamientos",
    tag: "Manipulación",
    impact: 78,
    level: "Foco motor",
    desc: "Coordinación óculo-manual y ajuste de fuerza. El deslizamiento táctil no entrena la trayectoria ni la puntería real.",
    color: "bg-[#7A9E4D]",
    light: "bg-[#EEF5E2]",
  },
  {
    icon: Footprints,
    name: "Equilibrio",
    tag: "Estabilidad",
    impact: 82,
    level: "Foco motor",
    desc: "Control postural estático y dinámico. Más horas sentado implican menos variedad de apoyos y menor tono estabilizador.",
    color: "bg-[#E8A838]",
    light: "bg-[#FEF3DE]",
  },
];

const steps = [
  {
    n: "01",
    title: "Evaluación inicial (Pre-test)",
    meta: "Semanas 1–2 · TGMD-3 + hábitos digitales",
    desc: "Valoramos las habilidades motrices básicas mediante el test validado TGMD-3 y registramos hábitos de actividad y pantalla con consentimiento familiar.",
  },
  {
    n: "02",
    title: "Asignación por aulas",
    meta: "Grupo Control · Grupo Intervención",
    desc: "Diseño cuasi-experimental en centros escolares: el grupo control mantiene su rutina habitual y el grupo intervención incorpora MotriTech.",
  },
  {
    n: "03",
    title: "Intervención práctica (8 semanas)",
    meta: "Retos web con cámara + Pausas activas",
    desc: "Sesiones breves de 3 a 10 minutos integradas en el aula, el recreo o el hogar, registradas de forma aislada en el panel de cada docente.",
  },
  {
    n: "04",
    title: "Evaluación final (Post-test)",
    meta: "Análisis comparativo del progreso",
    desc: "Comparamos la evolución motriz entre ambos grupos para verificar la eficacia real de las pausas activas gamificadas.",
  },
];

export default function Research() {
  const [selected, setSelected] = useState(1);

  return (
    <section id="proyecto" className="relative py-20 md:py-28" aria-label="El proyecto TFG">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-emerald-glow">
            <span className="h-px w-10 bg-emerald-glow" /> 01 — El problema y la investigación
          </p>
          <h2 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.2rem)] font-extrabold leading-[1.05]">
            El sedentarismo digital está frenando el desarrollo motor.
          </h2>
          <p className="mt-4 text-[16px] md:text-[17px] leading-relaxed text-muted-ink">
            No es solo “menos deporte”. Es menos salto, menos giro, menos lanzamiento y menos equilibrio en la ventana crítica de los 6 a los 12 años. Nuestro TFG lo evalúa y propone una solución práctica.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <motion.button
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
              className={`group rounded-3xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
                selected === i ? "border-ink bg-ink text-white shadow-soft" : "border-stone-line bg-white shadow-card hover:border-ink/25"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${selected === i ? "bg-lime-pop text-ink" : s.light + " text-ink"}`}>
                  <s.icon className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${selected === i ? "bg-white/10 text-lime-pop" : "bg-cream text-muted-ink"}`}>
                  {s.tag}
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl font-bold">{s.name}</h3>
              <p className={`mt-2 text-[13.5px] leading-relaxed ${selected === i ? "text-white/75" : "text-muted-ink"}`}>{s.desc}</p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-[12px] font-semibold">
                  <span className={selected === i ? "text-white/70" : "text-muted-ink"}>Relevancia en el estudio</span>
                  <span className={`font-display text-[13px] font-extrabold ${selected === i ? "text-lime-pop" : "text-ink"}`}>{s.level}</span>
                </div>
                <div className={`mt-2 h-2 overflow-hidden rounded-full ${selected === i ? "bg-white/15" : "bg-cream"}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.impact}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                    className={`h-full rounded-full ${selected === i ? "bg-lime-pop" : s.color}`}
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-4 flex items-start gap-2 text-[12.5px] text-muted-ink">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          Dimensiones motrices evaluadas en el marco del Trabajo de Fin de Grado (etapa de Educación Primaria, 6–12 años).
        </p>

        <div className="mt-16 md:mt-20 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-emerald-glow">
              <span className="h-px w-10 bg-emerald-glow" /> Metodología TFG
            </p>
            <h3 className="font-display mt-4 text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold leading-tight">
              Un diseño práctico, con grupo control y evaluación objetiva.
            </h3>
            <p className="mt-4 leading-relaxed text-muted-ink">
              Analizamos la relación entre <strong className="text-ink">hábitos de pantalla</strong> y <strong className="text-ink">competencia motriz</strong> durante 10 semanas combinando pruebas estandarizadas y visión artificial en el navegador.
            </p>

            <div className="mt-7 rounded-3xl border border-stone-line bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold uppercase tracking-wider text-muted-ink">Diseño comparativo</p>
                <span className="flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-[12px] font-bold text-moss"><BarChart3 className="h-3.5 w-3.5" /> Pre vs. Post</span>
              </div>
              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex justify-between text-[13px] font-semibold"><span className="flex items-center gap-2"><Users className="h-4 w-4 text-muted-ink" /> Grupo Control</span><span className="text-muted-ink">Rutina habitual</span></div>
                  <div className="mt-1.5 h-3 rounded-full bg-cream"><div className="h-full w-[35%] rounded-full bg-ink/25" /></div>
                </div>
                <div>
                  <div className="flex justify-between text-[13px] font-semibold"><span className="flex items-center gap-2"><Microscope className="h-4 w-4 text-emerald-glow" /> Grupo MotriTech</span><span className="text-emerald-glow">Pausas + Retos IA</span></div>
                  <div className="mt-1.5 h-3 rounded-full bg-cream"><div className="h-full w-[85%] rounded-full bg-gradient-to-r from-emerald-glow to-lime-deep" /></div>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-2xl bg-cream/70 p-3.5 text-[12.5px] text-muted-ink">
                <Timer className="h-4 w-4 shrink-0 text-moss" />
                Cada 30 min de pantalla continua → pausa activa de 3 min. Así rompemos el sedentarismo sin prohibir la tecnología.
              </div>
            </div>
          </div>

          <ol className="relative space-y-4">
            <span aria-hidden className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-glow/60 via-stone-line to-transparent" />
            {steps.map((st, i) => (
              <motion.li
                key={st.n}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
                className="group relative flex gap-5 rounded-3xl border border-stone-line bg-white p-6 md:p-7 shadow-card transition-all hover:shadow-soft hover:-translate-y-0.5"
              >
                <span className="font-display grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-[15px] font-extrabold text-lime-pop transition-colors group-hover:bg-moss">{st.n}</span>
                <div>
                  <h4 className="font-display text-lg font-bold">{st.title}</h4>
                  <p className="mt-0.5 text-[12.5px] font-semibold uppercase tracking-wider text-emerald-glow">{st.meta}</p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">{st.desc}</p>
                </div>
              </motion.li>
            ))}
            <li>
              <a href="#colegios" className="group flex items-center justify-between rounded-3xl bg-moss p-6 md:p-7 text-white shadow-soft transition-all hover:bg-pine">
                <span>
                  <span className="font-display block text-lg font-bold">¿Tu centro quiere participar en el estudio?</span>
                  <span className="mt-1 block text-[13.5px] text-white/70">Inscripción abierta · Sin coste para centros educativos</span>
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime-pop text-ink transition-transform group-hover:translate-x-1"><ArrowRight className="h-5 w-5" /></span>
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
