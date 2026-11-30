import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { School, Users, HeartHandshake, BadgeCheck, ArrowRight, CheckCircle2, ShieldCheck, Clock3, Gift, Loader2, FileCheck2 } from "lucide-react";
import { cn } from "../utils/cn";
import { supabase } from "../lib/supabase";

type Profile = "colegio" | "familia";

const benefits = [
  { icon: Gift, title: "Sin coste", desc: "Kit completo: retos con cámara, pausa activa, panel docente y formación." },
  { icon: BadgeCheck, title: "Informe motor", desc: "Informe agregado por aula con evolución y recomendaciones." },
  { icon: Clock3, title: "Solo 10 min/día", desc: "Integrado en recreo o casa. Cero carga para docentes." },
];

export default function Schools() {
  const [profile, setProfile] = useState<Profile>("colegio");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({ nombre: "", email: "", centro: "", ciudad: "", alumnos: "100-300", mensaje: "" });
  const [consent, setConsent] = useState(false);
  const [info, setInfo] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: "" });
  };

  const downloadConsentTemplate = () => {
    const content = `MODELO DE CONSENTIMIENTO INFORMADO PARA FAMILIAS Y TUTORES LEGALES
Proyecto Académico de Investigación: MotriTech (TFG · 4º CC. Actividad Física y del Deporte)
----------------------------------------------------------------------------------------

1. OBJETO DEL ESTUDIO
El presente estudio universitario analiza el impacto de las pausas activas gamificadas y los retos motores interactivos en el desarrollo de las habilidades motrices básicas (test TGMD-3) en etapa escolar (6–12 años).

2. PROTECCIÓN DE DATOS Y PRIVACIDAD POR DISEÑO (RGPD · Art. 8)
- El análisis postural mediante cámara web se realiza exclusivamente de forma local en el navegador del dispositivo. En ningún caso se graba, almacena ni transmite vídeo o imagen del menor.
- Únicamente se registran métricas numéricas (repeticiones, tiempo de equilibrio y puntuación motriz) vinculadas a un código de aula gestionado por el docente responsable.
- La participación es voluntaria, gratuita y revocable en cualquier momento sin perjuicio académico.

3. AUTORIZACIÓN DEL PADRE, MADRE O TUTOR/A LEGAL
D./Dña. ___________________________________________________, con DNI/NIE __________________,
en calidad de padre/madre/tutor legal del alumno/a _________________________________________,
matriculado/a en el centro educativo _______________________________________ (Curso/Aula: __________),

[  ] AUTORIZO la participación de mi hijo/a en las sesiones de evaluación y actividad motriz del proyecto MotriTech.
[  ] NO AUTORIZO la participación.

Fecha: ____ de ________________ de 2026


Firma del padre, madre o tutor/a legal:
`;
    const blob = new Blob(["\uFEFF" + content], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Consentimiento_Parental_MotriTech_RGPD.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    const errs: Record<string, string> = {};
    if (form.nombre.trim().length < 2) errs.nombre = "Escribe tu nombre";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email no válido";
    if (profile === "colegio" && form.centro.trim().length < 2) errs.centro = "Indica el centro";
    if (!consent) errs.consent = "Necesitamos tu consentimiento para contactarte";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    const { error } = await supabase.from("solicitudes_colegios").insert({
      centro: form.centro.trim() || (profile === "familia" ? "Familia particular" : "Centro sin especificar"),
      contacto: `${form.nombre.trim()} (${profile === "colegio" ? "Colegio" : "Familia"})`,
      email: form.email.trim(),
      ciudad: form.ciudad.trim() || "No indicada",
      alumnos: profile === "colegio" ? form.alumnos : "1-3 (Familia)",
      mensaje: form.mensaje.trim() || (info ? "Solicita recibir avances del estudio." : "Sin mensaje adicional."),
    });

    if (error) {
      setStatus("idle");
      setSubmitError("No se pudo guardar la solicitud: " + error.message);
      return;
    }

    setStatus("done");
  };

  return (
    <section id="colegios" className="relative py-20 md:py-28" aria-label="Área para colegios">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-emerald-glow">
              <span className="h-px w-10 bg-emerald-glow" /> 03 — Participa
            </p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.1rem)] font-extrabold leading-[1.05]">
              Tu colegio puede mover la ciencia. <span className="italic text-moss">Literalmente.</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted-ink">
              Buscamos centros y familias para ampliar la muestra práctica del TFG. Participar es sencillo, seguro y deja un legado medible en tu alumnado.
            </p>

            <div className="mt-7 space-y-3">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-stone-line bg-white p-4 shadow-card"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-moss"><b.icon className="h-5 w-5" /></span>
                  <span><strong className="block text-[14.5px]">{b.title}</strong><span className="text-[13.5px] text-muted-ink">{b.desc}</span></span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl bg-ink p-6 md:p-7 text-white shadow-soft">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-lime-pop">Compromiso académico · TFG</p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/90">
                “El objetivo no es prohibir las pantallas, sino convertir la tecnología en una aliada para evaluar y estimular la motricidad real del alumnado.”
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-pop text-[13px] font-extrabold text-ink">MT</span>
                  <span>
                    <span className="block text-[13.5px] font-bold">Equipo investigador · 4º CCAFD</span>
                    <span className="block text-[12px] text-white/60">Proyecto académico sin ánimo de lucro · 2026</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={downloadConsentTemplate}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-[12px] font-bold text-lime-pop transition hover:bg-white/20"
                >
                  <FileCheck2 className="h-4 w-4" /> Modelo consentimiento RGPD
                </button>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-soft">
              <div className="flex items-center justify-between bg-cream/60 px-7 pt-6">
                <div className="grid w-full grid-cols-2 gap-2 rounded-2xl bg-white p-1.5 border border-stone-line">
                  {([
                    { id: "colegio", label: "Soy un colegio", icon: School },
                    { id: "familia", label: "Soy una familia", icon: Users },
                  ] as const).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProfile(p.id)}
                      aria-pressed={profile === p.id}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-bold transition-all",
                        profile === p.id ? "bg-ink text-white shadow" : "text-muted-ink hover:bg-ink/5"
                      )}
                    >
                      <p.icon className="h-4 w-4" /> {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status === "done" ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="p-8 md:p-10 text-center">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint"><CheckCircle2 className="h-8 w-8 text-emerald-glow" /></span>
                    <h3 className="font-display mt-5 text-2xl font-extrabold">¡Solicitud registrada!</h3>
                    <p className="mx-auto mt-2 max-w-sm text-[14.5px] text-muted-ink">
                      Gracias, <strong className="text-ink">{form.nombre || "participante"}</strong>. Hemos guardado tu solicitud en el sistema y te escribiremos a <strong className="text-ink">{form.email}</strong> con los siguientes pasos.
                    </p>
                    <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-cream/70 p-4 text-left text-[13px]">
                      <p className="font-bold">Qué ocurre ahora:</p>
                      <ol className="mt-2 space-y-1.5 text-muted-ink">
                        <li>1. Revisamos disponibilidad de grupos en tu zona.</li>
                        <li>2. Enviamos dossier + consentimientos RGPD para familias.</li>
                        <li>3. Agendamos presentación de 30 min con tu equipo.</li>
                      </ol>
                    </div>
                    <button onClick={() => { setStatus("idle"); setForm({ nombre: "", email: "", centro: "", ciudad: "", alumnos: "100-300", mensaje: "" }); setConsent(false); }} className="mt-6 text-[13.5px] font-semibold text-emerald-glow underline underline-offset-4">
                      Enviar otra solicitud
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={submit} className="space-y-4 p-7 md:p-8" noValidate aria-label="Formulario de participación">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="f-nombre" className="mb-1.5 block text-[13px] font-bold">Nombre y apellidos *</label>
                        <input id="f-nombre" value={form.nombre} onChange={set("nombre")} placeholder={profile === "colegio" ? "Ej. Marta Ruiz" : "Ej. Carlos Pérez"} autoComplete="name"
                          className={cn("w-full rounded-xl border bg-paper px-4 py-3 text-[14px] outline-none transition placeholder:text-ink/30 focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20", errors.nombre ? "border-red-400" : "border-stone-line")} />
                        {errors.nombre && <p className="mt-1 text-[12px] text-red-600">{errors.nombre}</p>}
                      </div>
                      <div>
                        <label htmlFor="f-email" className="mb-1.5 block text-[13px] font-bold">Email de contacto *</label>
                        <input id="f-email" type="email" value={form.email} onChange={set("email")} placeholder="contacto@colegio.es" autoComplete="email"
                          className={cn("w-full rounded-xl border bg-paper px-4 py-3 text-[14px] outline-none transition placeholder:text-ink/30 focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20", errors.email ? "border-red-400" : "border-stone-line")} />
                        {errors.email && <p className="mt-1 text-[12px] text-red-600">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="f-centro" className="mb-1.5 block text-[13px] font-bold">{profile === "colegio" ? "Centro educativo *" : "Centro de referencia"}</label>
                        <input id="f-centro" value={form.centro} onChange={set("centro")} placeholder="CEIP / Colegio…"
                          className={cn("w-full rounded-xl border bg-paper px-4 py-3 text-[14px] outline-none transition placeholder:text-ink/30 focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20", errors.centro ? "border-red-400" : "border-stone-line")} />
                        {errors.centro && <p className="mt-1 text-[12px] text-red-600">{errors.centro}</p>}
                      </div>
                      <div>
                        <label htmlFor="f-ciudad" className="mb-1.5 block text-[13px] font-bold">Ciudad</label>
                        <input id="f-ciudad" value={form.ciudad} onChange={set("ciudad")} placeholder="Ej. Madrid" autoComplete="address-level2"
                          className="w-full rounded-xl border bg-paper px-4 py-3 text-[14px] outline-none transition placeholder:text-ink/30 focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20 border-stone-line" />
                      </div>
                    </div>

                    {profile === "colegio" && (
                      <div>
                        <label htmlFor="f-alumnos" className="mb-1.5 block text-[13px] font-bold">Nº de alumnos en etapa escolar</label>
                        <select id="f-alumnos" value={form.alumnos} onChange={set("alumnos")} className="w-full rounded-xl border border-stone-line bg-paper px-4 py-3 text-[14px] outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20">
                          <option value="0-100">Menos de 100</option>
                          <option value="100-300">100 – 300</option>
                          <option value="300-600">300 – 600</option>
                          <option value="600+">Más de 600</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label htmlFor="f-msg" className="mb-1.5 block text-[13px] font-bold">Cuéntanos tu interés <span className="font-medium text-muted-ink">(opcional)</span></label>
                      <textarea id="f-msg" rows={3} value={form.mensaje} onChange={set("mensaje")} placeholder="Ej. Queremos reducir el sedentarismo en recreos y medir el progreso motor…"
                        className="w-full resize-none rounded-xl border border-stone-line bg-paper px-4 py-3 text-[14px] outline-none transition placeholder:text-ink/30 focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20" />
                    </div>

                    <div className="space-y-3 rounded-2xl bg-cream/60 p-4">
                      <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug">
                        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#0FA47A]" />
                        <span>
                          He leído y acepto el tratamiento de mis datos para gestionar mi participación en el estudio. <strong>*</strong>
                          <span className="block text-muted-ink">Datos de contacto del adulto solicitante. Nunca pedimos datos directos de menores en este formulario.</span>
                        </span>
                      </label>
                      <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug">
                        <input type="checkbox" checked={info} onChange={(e) => setInfo(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#0FA47A]" />
                        <span>Quiero recibir avances del estudio y recursos de motricidad. <span className="text-muted-ink">(opcional, baja en 1 clic)</span></span>
                      </label>
                      {errors.consent && <p className="text-[12px] font-semibold text-red-600">{errors.consent}</p>}
                    </div>

                    {submitError && (
                      <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-[12.5px] font-medium text-red-700">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[15px] font-bold text-white transition hover:bg-moss disabled:opacity-70"
                    >
                      {status === "sending" ? (<><Loader2 className="h-5 w-5 animate-spin" /> Guardando solicitud…</>) : (<>Solicitar participación <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></>)}
                    </button>

                    <p className="flex items-start gap-2 text-[12px] leading-relaxed text-muted-ink">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-glow" />
                      Protegemos a los menores por diseño: consentimiento parental verificable, datos de menores anonimizados y agregados, y derecho de supresión en cualquier momento.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-4 flex items-center justify-center gap-2 text-[12.5px] text-muted-ink">
              <HeartHandshake className="h-4 w-4" /> ¿Dudas? Envíanos tus datos y te remitimos el dossier del TFG sin compromiso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
