import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const starters = ["¿Qué es una pausa activa?", "Reto de equilibrio para hoy", "¿Cuánto debe moverse mi hijo?", "¿Cómo protege datos de menores?"];

function answer(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("pausa")) return "Una pausa activa son 3 minutos de movimiento que interrumpen el sedentarismo: por ejemplo, 20 saltos suaves + 30″ de equilibrio por pierna + 5 respiraciones profundas. La extensión MotriTech la propone cada 30 min de pantalla. 🧘";
  if (s.includes("equilibrio") || s.includes("reto")) return "Reto de hoy 🦩 «La cigüeña»: 30″ por pierna, 3 rondas, brazos en cruz. Si es fácil, cierra los ojos 5″. Suma +12 XP en la app. ¿Quieres que te guíe paso a paso?";
  if (s.includes("cuánto") || s.includes("cuanto") || s.includes("moverse") || s.includes("debe")) return "La OMS recomienda al menos 60 min/día de actividad física moderada-vigorosa para 5–17 años, con juegos que fortalezcan huesos y músculos 3 días/semana. Con MotriTech la media de la red ya va por 48 min. 💪";
  if (s.includes("datos") || s.includes("privacidad") || s.includes("menor") || s.includes("rgpd")) return "Protegemos por diseño 🛡️: la cuenta es familiar (nunca del menor), pedimos consentimiento parental verificable y solo publicamos datos agregados y anonimizados por centro. Puedes ejercer supresión cuando quieras.";
  if (s.includes("colegio") || s.includes("tótem") || s.includes("totem") || s.includes("particip")) return "¡Genial! Los colegios reciben app + extensión + tótem en préstamo y un informe motor por aula. Solo necesitan 10 min/día en el recreo. Desliza a «Área de colegios» y solicita plaza en 1 minuto. 🏫";
  if (s.includes("hola") || s.includes("buenas")) return "¡Hola! Soy Motri 🤖, tu asistente de movimiento. Puedo proponerte retos, explicar la ciencia del TFG o ayudarte a participar. ¿Por dónde empezamos?";
  if (s.includes("gracias")) return "¡A mover esos pies! 🚀 Recuerda: pequeños retos diarios construyen grandes habilidades motrices.";
  return "Buena pregunta. En resumen: convertimos pantalla en movimiento con retos cortos y medibles. Prueba a preguntarme por «reto de hoy», «pausa activa» o «privacidad de menores». 💡";
}

export default function ChatbotWidget({ signal }: { signal: number }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "¡Hola! Soy Motri 🤖, el asistente de las familias. ¿Te propongo el consejo motriz de hoy?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { if (signal > 0) setOpen(true); }, [signal]);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing, open]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { from: "user", text: t }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: answer(t) }]);
      setTyping(false);
    }, 900 + Math.random() * 600);
  };

  const toggle = (v: boolean) => {
    setOpen(v);
  };

  return (
    <>
      <motion.button
        onClick={() => toggle(!open)}
        aria-label={open ? "Cerrar asistente Motri" : "Abrir asistente Motri"}
        className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-ink text-lime-pop shadow-2xl transition hover:scale-105 hover:bg-moss"
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence mode="wait">
          {open ? <X key="x" className="h-6 w-6" /> : <Bot key="b" className="h-7 w-7" />}
        </AnimatePresence>
        {!open && <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-glow text-[11px] font-bold text-white">1</span>}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            className="fixed bottom-[84px] right-4 md:right-5 z-[60] flex h-[480px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-2xl"
            role="dialog" aria-label="Chat con Motri, asistente familiar"
          >
            <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-lime-pop text-xl">🤖<span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" /></span>
              <div className="flex-1">
                <p className="text-[14px] font-bold">Motri · Asistente familiar</p>
                <p className="text-[12px] text-white/60">Consejos diarios · Responde al instante</p>
              </div>
              <Sparkles className="h-5 w-5 text-lime-pop" />
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-paper p-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.from === "bot" ? "flex justify-start" : "flex justify-end"}>
                  <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${m.from === "bot" ? "rounded-tl-md bg-white border border-stone-line shadow-sm" : "rounded-tr-md bg-ink text-white"}`}>
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <p className="flex gap-1 rounded-2xl rounded-tl-md border border-stone-line bg-white px-4 py-3">
                    {[0, 1, 2].map((d) => (<span key={d} className="h-2 w-2 animate-bounce rounded-full bg-ink/30" style={{ animationDelay: `${d * 0.15}s` }} />))}
                  </p>
                </div>
              )}
              <div ref={bottom} />
            </div>

            <div className="border-t border-stone-line bg-white p-3">
              <div className="mb-2.5 flex gap-1.5 overflow-x-auto no-scrollbar">
                {starters.map((s) => (
                  <button key={s} onClick={() => send(s)} className="shrink-0 rounded-full border border-stone-line bg-paper px-3 py-1.5 text-[12px] font-semibold transition hover:border-emerald-glow hover:bg-mint">
                    {s}
                  </button>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
                <label htmlFor="chat-input" className="sr-only">Escribe tu mensaje</label>
                <input
                  id="chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregunta sobre retos, pausas…"
                  className="flex-1 rounded-full border border-stone-line bg-paper px-4 py-2.5 text-[13.5px] outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20"
                />
                <button type="submit" aria-label="Enviar mensaje" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-moss">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
