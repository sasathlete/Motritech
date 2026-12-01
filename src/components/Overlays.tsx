import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  Cookie,
  FileText,
  LayoutDashboard,
  Smartphone,
  MonitorPause,
  Play,
  Pause,
  RotateCcw,
  Loader2,
  Lock,
  UserPlus,
  LogIn,
  GraduationCap,
  Users,
  Camera,
  History,
  LogOut,
  Trophy,
  Search,
  Activity,
  Timer,
  Sparkles,
  School,
  Mail,
  MapPin,
  KeyRound,
  Copy,
  Check,
  Download,
} from "lucide-react";
import { cn } from "../utils/cn";
import { supabase, type Perfil, type ResultadoMediaPipe, type UserRole } from "../lib/supabase";
import MotionLab, { CHALLENGES, type ChallengeDef } from "./MotionLab";

const ADMIN_EMAILS = ["sandragonzalezsm05@gmail.com"];

interface ExtendedPerfil extends Perfil {
  email?: string;
  colegio?: string | null;
  codigo_clase?: string | null;
}

interface SolicitudColegio {
  id: number;
  created_at: string;
  centro: string;
  contacto: string;
  email: string;
  ciudad: string;
  alumnos: string;
  mensaje: string;
}

export type LegalTab = "aviso" | "privacidad" | "cookies" | null;

export function LegalModals({ tab, onClose }: { tab: LegalTab; onClose: () => void }) {
  const [inner, setInner] = useState<"aviso" | "privacidad" | "cookies">("privacidad");
  useEffect(() => { if (tab) setInner(tab); }, [tab]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (tab) { document.body.style.overflow = "hidden"; window.addEventListener("keydown", onKey); }
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [tab, onClose]);

  return (
    <AnimatePresence>
      {tab && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label="Información legal">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-line px-6 py-4">
              <p className="font-display text-lg font-extrabold">Centro de confianza y legalidad</p>
              <button onClick={onClose} aria-label="Cerrar" className="grid h-10 w-10 place-items-center rounded-full bg-cream hover:bg-stone-line"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex gap-2 border-b border-stone-line bg-cream/50 px-6 py-3">
              {([
                { id: "aviso", label: "Aviso legal", icon: FileText },
                { id: "privacidad", label: "Privacidad", icon: ShieldCheck },
                { id: "cookies", label: "Cookies", icon: Cookie },
              ] as const).map((t) => (
                <button key={t.id} onClick={() => setInner(t.id)} className={cn("flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition", inner === t.id ? "bg-ink text-white" : "bg-white text-muted-ink border border-stone-line hover:border-ink/30")}>
                  <t.icon className="h-3.5 w-3.5" /> {t.label}
                </button>
              ))}
            </div>
            <div className="overflow-y-auto p-6 md:p-8 text-[14px] leading-relaxed text-ink/80" style={{ maxHeight: "calc(85vh - 140px)" }}>
              {inner === "aviso" && (
                <div className="space-y-4">
                  <p className="rounded-2xl bg-mint p-4 text-[13px] text-moss"><strong>Nota de transparencia:</strong> MotriTech es un proyecto académico en desarrollo. No publicamos datos identificativos inventados: la información institucional definitiva se completará tras la validación del tribunal y la facultad.</p>
                  <h4 className="font-bold text-ink">1. Titularidad</h4>
                  <p>Este sitio web pertenece al proyecto académico <strong>MotriTech</strong>, Trabajo de Fin de Grado adscrito a la Facultad de Ciencias de la Actividad Física y del Deporte.</p>
                  <h4 className="font-bold text-ink">2. Objeto</h4>
                  <p>Divulgar la investigación sobre motricidad infantil y tecnología, ofrecer las herramientas del ecosistema (retos con cámara, pausa activa, control de aula y chatbot) y captar centros colaboradores para la muestra del estudio, sin ánimo de lucro.</p>
                  <h4 className="font-bold text-ink">3. Propiedad intelectual</h4>
                  <p>Contenidos, marca y software del proyecto para uso académico y divulgativo. Las imágenes ilustrativas pertenecen a sus respectivos autores (Pexels).</p>
                  <h4 className="font-bold text-ink">4. Contacto</h4>
                  <p>Para solicitar información, colaborar como centro educativo o ejercer tus derechos de protección de datos, utiliza el <strong>formulario oficial de la sección Participa</strong> en esta misma web.</p>
                </div>
              )}
              {inner === "privacidad" && (
                <div className="space-y-4">
                  <p className="rounded-2xl bg-mint p-4 text-[13px] text-moss"><strong>Resumen en claro:</strong> solo pedimos el email del adulto que contacta. Los datos de menores se tratan anonimizados y agregados por aula, con consentimiento parental, y nunca se venden ni se usan para publicidad.</p>
                  <h4 className="font-bold text-ink">Qué datos tratamos</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Formulario de participación:</strong> nombre y email del adulto solicitante, centro y mensaje. Base jurídica: consentimiento (art. 6.1.a RGPD).</li>
                    <li><strong>Uso del ecosistema:</strong> minutos activos, retos completados y métricas motrices aisladas por código de aula.</li>
                    <li><strong>Visión artificial en dispositivo:</strong> el análisis con cámara se procesa localmente en el navegador y nunca se almacena vídeo ni imagen.</li>
                  </ul>
                  <h4 className="font-bold text-ink">Menores de 14 años</h4>
                  <p>Conforme al art. 8 RGPD y la LOPDGDD, la participación de menores requiere <strong>consentimiento parental verificable</strong>.</p>
                </div>
              )}
              {inner === "cookies" && (
                <div className="space-y-4">
                  <p className="rounded-2xl bg-mint p-4 text-[13px] text-moss"><strong>Nuestra postura:</strong> esta web funciona sin cookies de rastreo. Solo usamos almacenamiento técnico para recordar tu elección de cookies y mantener tu sesión activa.</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button onClick={() => { localStorage.setItem("mt-consent", JSON.stringify({ necessary: true, analytics: false, ts: Date.now() })); onClose(); }} className="rounded-full border border-ink/20 px-5 py-2.5 text-[13px] font-bold">Solo necesarias</button>
                    <button onClick={() => { localStorage.setItem("mt-consent", JSON.stringify({ necessary: true, analytics: true, ts: Date.now() })); onClose(); }} className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-bold text-white">Aceptar medición</button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CookieBanner({ onOpenLegal }: { onOpenLegal: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem("mt-consent")) {
        const t = setTimeout(() => setVisible(true), 1400);
        return () => clearTimeout(t);
      }
    } catch { setVisible(true); }
  }, []);

  const choose = (analytics: boolean) => {
    try { localStorage.setItem("mt-consent", JSON.stringify({ necessary: true, analytics, ts: Date.now() })); } catch {}
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
          className="fixed inset-x-3 bottom-3 z-[70] md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md"
          role="dialog" aria-label="Aviso de cookies"
        >
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white/97 p-5 md:p-6 shadow-2xl backdrop-blur-xl" style={{ background: "rgba(255,255,255,0.98)" }}>
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream"><Cookie className="h-5 w-5" /></span>
              <div>
                <p className="text-[14.5px] font-bold">Respetamos tu privacidad 🍪</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-ink">
                  Usamos solo cookies técnicas. La medición agregada es opcional y anónima. Sin rastreo de menores.{" "}
                  <button onClick={onOpenLegal} className="font-semibold text-emerald-glow underline underline-offset-2">Leer política</button>
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button onClick={() => choose(false)} className="rounded-full border border-ink/15 px-4 py-2.5 text-[13px] font-bold transition hover:border-ink">Solo necesarias</button>
              <button onClick={() => choose(true)} className="rounded-full bg-ink px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-moss">Aceptar todas</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
