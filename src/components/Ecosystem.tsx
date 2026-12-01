import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MonitorPlay, MonitorPause, ScanLine, Bot, Check, ArrowRight, ArrowUpRight, Gamepad2, BellRing, QrCode, MessageCircleHeart, Camera, Timer, Film } from "lucide-react";
import { cn } from "../utils/cn";

const tools = [
  {
    id: "app",
    icon: MonitorPlay,
    name: "Retos Interactivos Web",
    tag: "Visión artificial en navegador",
    color: "bg-ink",
    accent: "text-lime-pop",
    desc: "Convierte cualquier pantalla con cámara en un laboratorio motor. Retos de 3–5 minutos evaluados en tiempo real desde la propia web, sin descargar ninguna app.",
    features: ["Retos interactivos de sentadilla, salto y equilibrio con cámara", "Funciona directo desde el navegador en móvil, tablet o portátil", "Sin anuncios ni compras. 100% RGPD-Kids"],
    cta: "Abrir retos con cámara",
    miniIcon: Gamepad2,
  },
  {
    id: "extension",
    icon: MonitorPause,
    name: "Pausa Activa Inteligente",
    tag: "Temporizador de movimiento",
    color: "bg-moss",
    accent: "text-lime-pop",
    desc: "Corta el sedentarismo digital frente al ordenador o tablet con pausas activas guiadas. Bloqueo amable por tiempo: el movimiento desbloquea.",
    features: ["Temporizador interactivo con aviso sonoro y cuenta atrás", "Al finalizar lanza un reto rápido de movilidad con cámara", "Sin necesidad de instalar complementos externos"],
    cta: "Iniciar pausa activa",
    miniIcon: BellRing,
  },
  {
    id: "totem",
    icon: ScanLine,
    name: "Control de Aula Docente",
    tag: "Seguimiento por código de clase",
    color: "bg-emerald-glow",
    accent: "text-white",
    desc: "Cada docente dispone de su propio código de clase para evaluar únicamente a su grupo escolar y consultar su evolución motriz.",
    features: ["Aislamiento total por centro educativo y código de aula", "Evaluación objetiva por sesión y alumno en el aula", "Datos anonimizados y agregados por centro"],
    cta: "Abrir Panel de Aula",
    miniIcon: QrCode,
  },
  {
    id: "chatbot",
    icon: Bot,
    name: "Chatbot Asistente",
    tag: "Consejos diarios para familias",
    color: "bg-[#E8A838]",
    accent: "text-ink",
    desc: "Un asistente que habla claro a las familias: ideas de juego, rutinas de 10 minutos y explicación sencilla del progreso motor.",
    features: ["Consejo diario personalizado por edad", "Resuelve dudas: ¿qué es el TGMD-3? ¿cuánto moverse?", "Lenguaje accesible, sin tecnicismos"],
    cta: "Probar chatbot",
    miniIcon: MessageCircleHeart,
  },
];

export default function Ecosystem({
  onDownload,
  onDashboard,
  onChat,
}: {
  onDownload: (tool?: string) => void;
  onDashboard: () => void;
  onChat: () => void;
}) {
  const [active, setActive] = useState(0);
  const tool = tools[active];

  const handleCta = () => {
    if (tool.id === "chatbot") onChat();
    else if (tool.id === "app" || tool.id === "totem") onDashboard();
    else onDownload(tool.name);
  };

  return (
    <section id="soluciones" className="relative bg-white border-y border-stone-line py-20 md:py-28 overflow-hidden" aria-label="Ecosistema de soluciones">
      <div aria-hidden className="absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-emerald-glow">
              <span className="h-px w-10 bg-emerald-glow" /> 02 — Nuestra red
            </p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.2rem)] font-extrabold leading-[1.05]">
              Un ecosistema, cuatro puertas al movimiento.
            </h2>
            <p className="mt-4 text-muted-ink leading-relaxed">Cada herramienta ataca el mismo problema desde un ángulo distinto: casa, pantalla, aula y familia. Todo integrado directamente en la web.</p>
          </div>
          <div className="flex items-center gap-2 text-[13px] font-semibold text-muted-ink">
            <span className="h-2 w-2 rounded-full bg-emerald-glow animate-pulse" /> 4 herramientas · 100% web sin descargas
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-ink/10 bg-paper p-6 md:p-10 shadow-soft">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-wider text-lime-pop">
                <Film className="h-3.5 w-3.5" /> Guía rápida · 25 segundos
              </span>
              <h3 className="font-display mt-4 text-[clamp(1.4rem,2.8vw,2.1rem)] font-extrabold leading-tight">
                Descubre cómo funciona MotriTech en menos de medio minuto
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-ink">
                Mira cómo entrar con tu perfil o en modo demo, colocar la cámara a 2 metros de distancia y completar los retos motrices sin grabar ni almacenar imágenes.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "1. Elige Alumno/Profesor con código de clase o prueba el Modo Demo",
                  "2. Coloca el dispositivo a 2 metros viendo tu cuerpo entero",
                  "3. Realiza el reto guiado y guarda tu puntuación al instante",
                ].map((paso) => (
                  <li key={paso} className="flex items-start gap-2.5 text-[14px] font-medium">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-glow/15 text-emerald-glow">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {paso}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <button
                  onClick={onDashboard}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-moss"
                >
                  <Camera className="h-4 w-4 text-lime-pop" />
                  Probar retos con cámara ahora
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-3xl bg-ink p-6 md:p-8">
              <div className="w-full max-w-[230px] overflow-hidden rounded-[28px] border-[5px] border-white/20 bg-black shadow-2xl">
                <video
                  src="/tutorial-motritech.mp4.mp4"
                  poster="/hero-motritech.jpg.jpeg"
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[9/16] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                Pulsa Play para ver el tutorial
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Herramientas MotriTech">
          {tools.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn(
                "group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300",
                active === i ? "border-ink bg-ink text-white shadow-soft -translate-y-1" : "border-stone-line bg-paper hover:border-ink/30 hover:bg-cream"
              )}
            >
              <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-colors", active === i ? t.color + " " + t.accent : "bg-white border border-stone-line text-ink")}>
                <t.icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[14.5px] font-bold leading-tight">{t.name}</span>
                <span className={cn("mt-0.5 block text-[12px] font-medium", active === i ? "text-white/60" : "text-muted-ink")}>{t.tag}</span>
              </span>
            </button>
          ))}
        </div><div className="mt-6 overflow-hidden rounded-[28px] border border-ink/10 bg-paper shadow-soft">
          <AnimatePresence mode="wait">
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid lg:grid-cols-2"
              role="tabpanel"
            >
              <div className="p-7 md:p-12">
                <span className={cn("inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-wider text-white", tool.color)}>
                  <tool.miniIcon className="h-3.5 w-3.5" /> {tool.tag}
                </span>
                <h3 className="font-display mt-5 text-[clamp(1.5rem,3vw,2.3rem)] font-extrabold leading-tight">{tool.name}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted-ink">{tool.desc}</p>
                <ul className="mt-6 space-y-3">
                  {tool.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[14.5px] font-medium">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-glow/15 text-emerald-glow"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button onClick={handleCta} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-moss">
                    {tool.id === "app" || tool.id === "totem" ? <Camera className="h-4 w-4 text-lime-pop" /> : null}
                    {tool.id === "extension" ? <Timer className="h-4 w-4 text-lime-pop" /> : null}
                    {tool.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a href="#colegios" className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-6 py-3.5 text-[14px] font-semibold transition hover:border-ink/40">
                    Sumar mi centro <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="relative flex items-center justify-center overflow-hidden bg-ink p-7 md:p-12 min-h-[420px]">
                <div aria-hidden className="absolute inset-0 bg-dots-light opacity-60" />
                <div aria-hidden className="absolute -top-20 -right-20 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: "#D8FF3D" }} />
                <div aria-hidden className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ background: "#0FA47A" }} />

                {tool.id === "app" && (
                  <div onClick={onDashboard} className="cursor-pointer relative w-[240px] rounded-[32px] border-[6px] border-white/15 bg-white shadow-2xl overflow-hidden transition hover:scale-105">
                    <div className="bg-ink px-4 pb-4 pt-5 text-white">
                      <p className="text-[10px] uppercase tracking-widest text-white/50">Laboratorio Web</p>
                      <p className="font-display text-[17px] font-bold">¡Hora del reto! ⚡</p>
                      <div className="mt-2 h-1.5 rounded-full bg-white/15"><div className="h-full w-[68%] rounded-full bg-lime-pop" /></div>
                    </div>
                    <div className="space-y-2 p-3">
                      {[
                        { e: "🦵", t: "Sentadillas controladas", xp: "+10 XP", done: true },
                        { e: "🦩", t: "Equilibrio monopodal", xp: "+10 XP", done: true },
                        { e: "⭐", t: "Jumping Jacks", xp: "+12 XP", done: false },
                      ].map((r) => (
                        <div key={r.t} className={`flex items-center gap-2.5 rounded-2xl border p-2.5 ${r.done ? "border-emerald-glow/30 bg-mint" : "border-stone-line bg-white"}`}>
                          <span className="text-xl">{r.e}</span>
                          <span className="flex-1 text-[12px] font-bold leading-tight">{r.t}</span>
                          <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${r.done ? "bg-emerald-glow text-white" : "bg-cream text-ink"}`}>{r.done ? "✓" : r.xp}</span>
                        </div>
                      ))}
                      <div className="rounded-2xl bg-ink p-3 text-center text-[12px] font-bold text-lime-pop">Abrir cámara ahora →</div>
                    </div>
                  </div>
                )}

                {tool.id === "extension" && (
                  <div onClick={() => onDownload(tool.name)} className="cursor-pointer relative w-full max-w-[380px] overflow-hidden rounded-2xl bg-white shadow-2xl transition hover:scale-[1.02]">
                    <div className="flex items-center gap-1.5 border-b border-stone-line bg-cream/60 px-4 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      <span className="ml-3 flex-1 rounded-full bg-white px-3 py-1 text-[11px] text-muted-ink">motritech.vercel.app/pausa-activa</span>
                    </div>
                    <div className="p-6 text-center">
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint text-3xl">🧘</span>
                      <p className="font-display mt-3 text-lg font-extrabold">Pausa activa lista</p>
                      <p className="mt-1 text-[13px] text-muted-ink">Activa el temporizador y muévete al sonar.</p>
                      <div className="mx-auto mt-4 grid h-24 w-24 place-items-center rounded-full border-[6px] border-mint">
                        <span className="font-display text-2xl font-extrabold">3:00</span>
                      </div>
                      <div className="mt-4">
                        <span className="block rounded-xl bg-ink py-2.5 text-[12.5px] font-bold text-lime-pop">Abrir temporizador ▶</span>
                      </div>
                    </div>
                  </div>
                )}

                {tool.id === "totem" && (
                  <div onClick={onDashboard} className="cursor-pointer relative flex items-center gap-5 transition hover:scale-105">
                    <div className="w-[170px] overflow-hidden rounded-[24px] border-[5px] border-white/20 bg-gradient-to-b from-moss to-ink p-4 text-center text-white shadow-2xl">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-lime-pop">Código de Aula</p>
                      <div className="mx-auto mt-3 grid h-28 w-28 place-items-center rounded-2xl bg-white p-2">
                        <QrCode className="h-20 w-20 text-ink" />
                      </div>
                      <p className="font-display mt-3 text-[14px] font-bold leading-tight">Gestiona tus alumnos</p>
                      <p className="mt-1 text-[11px] text-white/60">Acceso docente 🏆</p>
                    </div>
                    <div className="hidden sm:block space-y-2">
                      {["CANTOS-4B · 20 alumnos", "CANTERAS-3A · 23 alumnos", "Datos aislados por clase"].map((r, i) => (
                        <div key={r} className={`rounded-xl px-4 py-2.5 text-[12.5px] font-bold ${i === 0 ? "bg-lime-pop text-ink" : "bg-white/10 text-white"}`}>{r}</div>
                      ))}
                    </div>
                  </div>
                )}

                {tool.id === "chatbot" && (
                  <div onClick={onChat} className="cursor-pointer relative w-full max-w-[340px] overflow-hidden rounded-[24px] bg-white shadow-2xl transition hover:scale-105">
                    <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-white">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-pop text-lg">🤖</span>
                      <div><p className="text-[13px] font-bold">Motri · Asistente familiar</p><p className="flex items-center gap-1 text-[11px] text-white/60"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> en línea</p></div>
                    </div>
                    <div className="space-y-2.5 p-4 text-[13px]">
                      <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-cream px-3.5 py-2.5">¡Hola! 👋 Hoy toca <strong>equilibrio</strong>. ¿Probamos el reto de la cigüeña? 🦩</p>
                      <p className="ml-auto max-w-[75%] rounded-2xl rounded-tr-md bg-ink px-3.5 py-2.5 text-white">¡Sí! ¿Cuánto tiempo?</p>
                      <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-cream px-3.5 py-2.5">30 segundos por pierna, 3 rondas. Pulsa aquí para abrirme ⏱️</p>
                    </div>
                  </div>
                )}

                <p className="absolute bottom-4 text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">Haz clic para abrir herramienta</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
