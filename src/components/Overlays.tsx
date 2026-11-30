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

// Correo autorizado como única Superadministradora de MotriTech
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

/* ---------- LEGAL MODALS ---------- */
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

/* ---------- COOKIE BANNER ---------- */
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

/* ---------- REAL SUPABASE + MEDIAPIPE ACCESS, DEMO & CLASS MODAL ---------- */
export function DashboardModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [demoChallenge, setDemoChallenge] = useState<ChallengeDef | null>(null);
  const [demoPickerOpen, setDemoPickerOpen] = useState(false);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState<UserRole>("alumno");
  const [colegioInput, setColegioInput] = useState("");
  const [codigoClaseInput, setCodigoClaseInput] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");

  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");
  const [perfil, setPerfil] = useState<ExtendedPerfil | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [editClassCode, setEditClassCode] = useState("");
  const [editSchoolName, setEditSchoolName] = useState("");
  const [savingClass, setSavingClass] = useState(false);

  const [studentTab, setStudentTab] = useState<"retos" | "historial">("retos");
  const [activeChallenge, setActiveChallenge] = useState<ChallengeDef | null>(null);
  const [myResults, setMyResults] = useState<ResultadoMediaPipe[]>([]);

  const [teacherTab, setTeacherTab] = useState<"resultados" | "solicitudes">("resultados");
  const [classResults, setClassResults] = useState<ResultadoMediaPipe[]>([]);
  const [classStudents, setClassStudents] = useState<ExtendedPerfil[]>([]);
  const [solicitudes, setSolicitudes] = useState<SolicitudColegio[]>([]);
  const [teacherFilter, setTeacherFilter] = useState("");
  const [loadingData, setLoadingData] = useState(false);

  const isSuperAdmin = ADMIN_EMAILS.includes(userEmail.toLowerCase().trim());

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      checkUser();
    } else {
      document.body.style.overflow = "";
      setActiveChallenge(null);
      setDemoChallenge(null);
      setDemoPickerOpen(false);
    }
  }, [open]);

  const checkUser = async () => {
    setLoadingSession(true);
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      setUserId(session.user.id);
      setUserEmail(session.user.email || "");
      await loadProfileAndData(session.user.id, session.user.email || "", session.user.user_metadata);
    } else {
      setUserId(null);
      setUserEmail("");
      setPerfil(null);
    }
    setLoadingSession(false);
  };

  const loadProfileAndData = async (uid: string, currentEmail: string, meta?: Record<string, any>) => {
    setLoadingData(true);
    let { data: prof } = await supabase
      .from("perfiles")
      .select("*")
      .eq("id", uid)
      .single();

    if (!prof) {
      const fallbackProf: ExtendedPerfil = {
        id: uid,
        email: currentEmail,
        nombre: meta?.nombre || "Usuario MotriTech",
        rol: (meta?.rol as UserRole) || "alumno",
        colegio: meta?.colegio || null,
        codigo_clase: meta?.codigo_clase ? String(meta.codigo_clase).toUpperCase() : null,
      };
      await supabase.from("perfiles").upsert(fallbackProf);
      prof = fallbackProf;
    }

    const typedProf = prof as ExtendedPerfil;
    setPerfil(typedProf);
    setEditClassCode(typedProf.codigo_clase || "");
    setEditSchoolName(typedProf.colegio || "");

    const adminFlag = ADMIN_EMAILS.includes(currentEmail.toLowerCase().trim());

    if (typedProf.rol === "profesor" || adminFlag) {
      const normalizedCode = (typedProf.codigo_clase || "").trim().toUpperCase();

      if (normalizedCode) {
        const { data: studentsData } = await supabase
          .from("perfiles")
          .select("*")
          .eq("rol", "alumno")
          .eq("codigo_clase", normalizedCode);

        const studentsList = (studentsData as ExtendedPerfil[]) || [];
        setClassStudents(studentsList);

        const studentIds = studentsList.map((s) => s.id);
        if (studentIds.length > 0) {
          const { data: resData } = await supabase
            .from("resultados_mediapipe")
            .select("*, perfiles(nombre, rol)")
            .in("user_id", studentIds)
            .order("created_at", { ascending: false });
          setClassResults((resData as ResultadoMediaPipe[]) || []);
        } else {
          setClassResults([]);
        }
      } else {
        setClassStudents([]);
        setClassResults([]);
      }

      if (adminFlag) {
        const { data: solData } = await supabase
          .from("solicitudes_colegios")
          .select("*")
          .order("created_at", { ascending: false });
        setSolicitudes((solData as SolicitudColegio[]) || []);
      } else {
        setSolicitudes([]);
      }
    } else {
      const { data: resData } = await supabase
        .from("resultados_mediapipe")
        .select("*")
        .eq("user_id", uid)
        .order("created_at", { ascending: false });
      setMyResults((resData as ResultadoMediaPipe[]) || []);
    }
    setLoadingData(false);
  };

  const handleSaveClassSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !perfil) return;
    const cleanCode = editClassCode.trim().toUpperCase();
    if (cleanCode.length < 3) return;
    setSavingClass(true);
    await supabase
      .from("perfiles")
      .update({
        codigo_clase: cleanCode,
        colegio: editSchoolName.trim() || perfil.colegio || null,
      })
      .eq("id", userId);
    setSavingClass(false);
    await loadProfileAndData(userId, userEmail);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthInfo("");
    if (!email.includes("@") || password.length < 6) {
      setAuthError("Introduce un correo válido y una contraseña de al menos 6 caracteres.");
      return;
    }

    setAuthLoading(true);
    if (authMode === "register") {
      if (nombre.trim().length < 2) {
        setAuthLoading(false);
        setAuthError("Escribe tu nombre para identificarte en la plataforma.");
        return;
      }
      if (codigoClaseInput.trim().length < 3) {
        setAuthLoading(false);
        setAuthError(
          rol === "profesor"
            ? "Crea un código único para tu clase (ej. CANTOS-4B) para vincular a tus alumnos."
            : "Introduce el código de clase que te ha dado tu profesor/a (ej. CANTOS-4B)."
        );
        return;
      }
      if (rol === "profesor" && colegioInput.trim().length < 2) {
        setAuthLoading(false);
        setAuthError("Indica el nombre de tu centro educativo.");
        return;
      }

      const cleanCode = codigoClaseInput.trim().toUpperCase();
      const cleanSchool = colegioInput.trim();

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            nombre: nombre.trim(),
            rol,
            colegio: cleanSchool || null,
            codigo_clase: cleanCode,
          },
        },
      });
      setAuthLoading(false);
      if (error) {
        setAuthError(error.message);
        return;
      }
      if (data.session?.user) {
        setUserId(data.session.user.id);
        setUserEmail(data.session.user.email || "");
        await loadProfileAndData(data.session.user.id, data.session.user.email || "", {
          nombre: nombre.trim(),
          rol,
          colegio: cleanSchool || null,
          codigo_clase: cleanCode,
        });
      } else {
        setAuthInfo("¡Cuenta creada! Revisa tu correo o inicia sesión directamente.");
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      setAuthLoading(false);
      if (error) {
        setAuthError("Correo o contraseña incorrectos. Si aún no tienes cuenta, pulsa en 'Crear cuenta'.");
        return;
      }
      if (data.user) {
        setUserId(data.user.id);
        setUserEmail(data.user.email || "");
        await loadProfileAndData(data.user.id, data.user.email || "", data.user.user_metadata);
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserId(null);
    setUserEmail("");
    setPerfil(null);
    setActiveChallenge(null);
    setMyResults([]);
    setClassResults([]);
    setClassStudents([]);
    setSolicitudes([]);
  };

  const copyClassCode = () => {
    if (!perfil?.codigo_clase) return;
    navigator.clipboard?.writeText(perfil.codigo_clase);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const exportClassCsv = () => {
    if (!perfil) return;
    const headers = ["Centro", "Codigo_Clase", "Alumno", "Ejercicio", "Marca", "Puntuacion_100", "Feedback", "Fecha"];
    const rows = filteredTeacherResults.map((r) => [
      `"${(perfil.colegio || "Centro educativo").replace(/"/g, '""')}"`,
      `"${(perfil.codigo_clase || "").replace(/"/g, '""')}"`,
      `"${(r.perfiles?.nombre || "Alumno").replace(/"/g, '""')}"`,
      `"${r.ejercicio.replace(/"/g, '""')}"`,
      r.repeticiones,
      r.puntuacion,
      `"${(r.feedback || "").replace(/"/g, '""')}"`,
      `"${new Date(r.created_at).toLocaleString("es-ES")}"`,
    ]);
    const csvContent = "\uFEFF" + [headers.join(";"), ...rows.map((e) => e.join(";"))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Acta_MotriTech_${perfil.codigo_clase || "Aula"}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredTeacherResults = classResults.filter((r) => {
    if (!teacherFilter.trim()) return true;
    const q = teacherFilter.toLowerCase();
    const studentName = r.perfiles?.nombre?.toLowerCase() || "";
    return studentName.includes(q) || r.ejercicio.toLowerCase().includes(q);
  });

  const avgMyScore =
    myResults.length > 0
      ? Math.round(myResults.reduce((acc, r) => acc + (r.puntuacion || 0), 0) / myResults.length)
      : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink/60 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Acceso MotriTech"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "w-full overflow-hidden rounded-3xl bg-white shadow-2xl transition-all",
              userId || demoPickerOpen || demoChallenge ? "max-w-3xl" : "max-w-md"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 bg-ink px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <LayoutDashboard className="h-5 w-5 text-lime-pop" />
                <div>
                  <p className="font-display text-[16px] font-extrabold leading-tight">
                    {demoPickerOpen || demoChallenge
                      ? "Modo Demo · Retos con Cámara IA"
                      : perfil
                      ? isSuperAdmin
                        ? "Administración General · MotriTech"
                        : perfil.rol === "profesor"
                        ? `Control de Aula · ${perfil.colegio || "Mi Centro"}`
                        : "Retos Interactivos Web · Alumno"
                      : "Acceso a MotriTech"}
                  </p>
                  {perfil && !demoPickerOpen && !demoChallenge && (
                    <p className="text-[11.5px] text-white/70">
                      Hola, <strong className="text-lime-pop">{perfil.nombre}</strong> ·{" "}
                      {isSuperAdmin ? "SUPERADMIN" : perfil.rol.toUpperCase()}
                      {perfil.codigo_clase ? ` · Aula: ${perfil.codigo_clase}` : ""}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!demoPickerOpen && !demoChallenge && (
                  <button
                    onClick={() => {
                      setDemoChallenge(null);
                      setDemoPickerOpen(true);
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-lime-pop px-3 py-1.5 text-[12px] font-extrabold text-ink hover:brightness-95"
                  >
                    <Camera className="h-3.5 w-3.5" /> Demo Cámara
                  </button>
                )}
                {userId && (
                  <button
                    onClick={handleLogout}
                    title="Cerrar sesión"
                    className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-white/20"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Salir
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Cerrar"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="max-h-[82vh] overflow-y-auto p-6">
              {demoChallenge ? (
                <MotionLab
                  challenge={demoChallenge}
                  isDemo={true}
                  onBack={() => setDemoChallenge(null)}
                  onRegisterPrompt={() => {
                    setDemoChallenge(null);
                    setDemoPickerOpen(false);
                    setAuthMode("register");
                  }}
                />
              ) : demoPickerOpen ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-lg font-extrabold text-ink">Elige un reto para probar en directo</p>
                      <p className="text-[13px] text-muted-ink">Sesión rápida de 15 segundos sin guardar datos en base de datos.</p>
                    </div>
                    <button
                      onClick={() => setDemoPickerOpen(false)}
                      className="rounded-full border border-stone-line px-4 py-1.5 text-[12.5px] font-bold hover:bg-cream"
                    >
                      ← Volver
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {CHALLENGES.map((ch) => (
                      <div
                        key={ch.id}
                        className="flex flex-col justify-between rounded-2xl border border-stone-line bg-paper p-4 transition hover:border-ink hover:shadow-card"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-3xl">{ch.emoji}</span>
                            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                              Demo 15s
                            </span>
                          </div>
                          <h4 className="font-display mt-3 text-[15px] font-extrabold leading-snug">{ch.titulo}</h4>
                          <p className="mt-1 text-[12px] text-muted-ink">{ch.subtitulo}</p>
                        </div>
                        <button
                          onClick={() => setDemoChallenge(ch)}
                          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-ink py-2.5 text-[12.5px] font-bold text-lime-pop transition hover:bg-moss"
                        >
                          <Camera className="h-3.5 w-3.5" /> Probar ahora
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : loadingSession ? (
                <div className="grid place-items-center py-12 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-emerald-glow" />
                  <p className="mt-3 text-[14px] font-semibold">Conectando con MotriTech…</p>
                </div>
              ) : !userId || !perfil ? (
                <div>
                  <div className="mb-5 rounded-2xl border border-emerald-glow/30 bg-mint/60 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[13px] font-extrabold text-ink">¿Solo quieres probar la cámara IA?</p>
                        <p className="text-[12px] text-muted-ink">Lanza un reto demo de 15 segundos sin registrarte.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDemoPickerOpen(true)}
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[12.5px] font-bold text-lime-pop transition hover:bg-moss"
                      >
                        <Camera className="h-3.5 w-3.5" /> Demo rápida
                      </button>
                    </div>
                  </div>

                  <div className="mb-5 grid grid-cols-2 rounded-full bg-cream p-1">
                    <button
                      type="button"
                      onClick={() => { setAuthMode("login"); setAuthError(""); }}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-full py-2 text-[13px] font-bold transition",
                        authMode === "login" ? "bg-ink text-white shadow" : "text-muted-ink hover:text-ink"
                      )}
                    >
                      <LogIn className="h-3.5 w-3.5" /> Entrar
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode("register"); setAuthError(""); }}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-full py-2 text-[13px] font-bold transition",
                        authMode === "register" ? "bg-ink text-white shadow" : "text-muted-ink hover:text-ink"
                      )}
                    >
                      <UserPlus className="h-3.5 w-3.5" /> Crear cuenta
                    </button>
                  </div>

                  <form onSubmit={handleAuth} className="space-y-3.5">
                    {authMode === "register" && (
                      <>
                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold">¿Cuál es tu perfil?</label>
                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => setRol("alumno")}
                              className={cn(
                                "flex flex-col items-center gap-1 rounded-2xl border p-3 text-center transition",
                                rol === "alumno"
                                  ? "border-ink bg-mint text-ink ring-2 ring-emerald-glow/30"
                                  : "border-stone-line bg-paper text-muted-ink hover:border-ink/30"
                              )}
                            >
                              <GraduationCap className="h-5 w-5 text-emerald-glow" />
                              <span className="text-[13px] font-extrabold">Soy Alumno/a</span>
                              <span className="text-[11px] opacity-75">Me uno con el código de mi clase</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setRol("profesor")}
                              className={cn(
                                "flex flex-col items-center gap-1 rounded-2xl border p-3 text-center transition",
                                rol === "profesor"
                                  ? "border-ink bg-mint text-ink ring-2 ring-emerald-glow/30"
                                  : "border-stone-line bg-paper text-muted-ink hover:border-ink/30"
                              )}
                            >
                              <Users className="h-5 w-5 text-moss" />
                              <span className="text-[13px] font-extrabold">Soy Profesor/a</span>
                              <span className="text-[11px] opacity-75">Gestiono los alumnos de mi aula</span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="mt-name" className="mb-1 block text-[13px] font-bold">
                            Nombre y apellidos (o alias)
                          </label>
                          <input
                            id="mt-name"
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Ej. Lucía García"
                            className="w-full rounded-xl border border-stone-line bg-paper px-4 py-2.5 text-[14px] outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20"
                          />
                        </div>

                        {rol === "profesor" && (
                          <div>
                            <label htmlFor="mt-school" className="mb-1 block text-[13px] font-bold">
                              Centro educativo *
                            </label>
                            <input
                              id="mt-school"
                              type="text"
                              value={colegioInput}
                              onChange={(e) => setColegioInput(e.target.value)}
                              placeholder="Ej. CEIP Cantos Altos"
                              className="w-full rounded-xl border border-stone-line bg-paper px-4 py-2.5 text-[14px] outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20"
                            />
                          </div>
                        )}

                        <div>
                          <label htmlFor="mt-class-code" className="mb-1 block text-[13px] font-bold">
                            {rol === "profesor" ? "Crea un Código de Clase para tus alumnos *" : "Código de Clase de tu profesor/a *"}
                          </label>
                          <input
                            id="mt-class-code"
                            type="text"
                            value={codigoClaseInput}
                            onChange={(e) => setCodigoClaseInput(e.target.value.toUpperCase())}
                            placeholder="Ej. CANTOS-4B"
                            className="w-full rounded-xl border border-stone-line bg-paper px-4 py-2.5 font-mono text-[14px] uppercase outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20"
                          />
                          <p className="mt-1 text-[11.5px] text-muted-ink">
                            {rol === "profesor"
                              ? "Tus alumnos introducirán este código al registrarse para aparecer solo en tu aula."
                              : "Pide este código a tu docente para que tus resultados le lleguen a tu grupo."}
                          </p>
                        </div>
                      </>
                    )}

                    <div>
                      <label htmlFor="mt-email" className="mb-1 block text-[13px] font-bold">
                        Correo electrónico
                      </label>
                      <input
                        id="mt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.es"
                        className="w-full rounded-xl border border-stone-line bg-paper px-4 py-2.5 text-[14px] outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="mt-pass" className="mb-1 block text-[13px] font-bold">
                        Contraseña (mínimo 6 caracteres)
                      </label>
                      <input
                        id="mt-pass"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full rounded-xl border border-stone-line bg-paper px-4 py-2.5 text-[14px] outline-none focus:border-emerald-glow focus:ring-2 focus:ring-emerald-glow/20"
                      />
                    </div>

                    {authError && (
                      <p className="rounded-xl bg-red-50 p-3 text-[12.5px] font-medium text-red-700 border border-red-200">
                        {authError}
                      </p>
                    )}
                    {authInfo && (
                      <p className="rounded-xl bg-mint p-3 text-[12.5px] font-medium text-moss">
                        {authInfo}
                      </p>
                    )}

                    <button
                      disabled={authLoading}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[14px] font-bold text-white hover:bg-moss disabled:opacity-60"
                    >
                      {authLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Lock className="h-4 w-4 text-lime-pop" />
                      )}
                      {authMode === "login" ? "Entrar" : "Registrarme y entrar"}
                    </button>
                  </form>
                </div>
              ) : perfil.rol === "alumno" && !isSuperAdmin ? (
                <div className="space-y-5">
                  {!perfil.codigo_clase ? (
                    <form onSubmit={handleSaveClassSettings} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4">
                      <div className="flex-1">
                        <p className="text-[13px] font-bold text-amber-950">Vincúlate a tu clase</p>
                        <p className="text-[11.5px] text-amber-900">Introduce el código de tu profesor/a para compartirle tus marcas.</p>
                      </div>
                      <input
                        type="text"
                        value={editClassCode}
                        onChange={(e) => setEditClassCode(e.target.value.toUpperCase())}
                        placeholder="Ej. CANTOS-4B"
                        className="rounded-xl border border-amber-300 bg-white px-3 py-2 font-mono text-[13px] uppercase"
                      />
                      <button
                        disabled={savingClass}
                        className="rounded-xl bg-ink px-4 py-2 text-[12.5px] font-bold text-lime-pop"
                      >
                        Unirme
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between rounded-2xl border border-stone-line bg-cream/60 px-4 py-2.5 text-[12.5px]">
                      <span>
                        Grupo vinculado: <strong className="font-mono text-moss">{perfil.codigo_clase}</strong>
                      </span>
                      <span className="text-muted-ink">Tus resultados solo los ve tu docente</span>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3 rounded-2xl bg-mint p-4 text-center">
                    <div className="rounded-xl bg-white p-3 shadow-xs">
                      <p className="font-display text-xl font-extrabold text-ink">{myResults.length}</p>
                      <p className="text-[11px] font-semibold text-muted-ink">Retos completados</p>
                    </div>
                    <div className="rounded-xl bg-white p-3 shadow-xs">
                      <p className="font-display text-xl font-extrabold text-emerald-glow">{avgMyScore}/100</p>
                      <p className="text-[11px] font-semibold text-muted-ink">Puntuación media</p>
                    </div>
                    <div className="rounded-xl bg-white p-3 shadow-xs">
                      <p className="font-display text-xl font-extrabold text-ink">
                        {myResults.reduce((acc, r) => acc + (r.repeticiones || 0), 0)}
                      </p>
                      <p className="text-[11px] font-semibold text-muted-ink">Reps / Segs totales</p>
                    </div>
                  </div>

                  <div className="flex gap-2 border-b border-stone-line pb-3">
                    <button
                      onClick={() => { setStudentTab("retos"); setActiveChallenge(null); }}
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition",
                        studentTab === "retos" ? "bg-ink text-white" : "bg-cream text-muted-ink hover:text-ink"
                      )}
                    >
                      <Camera className="h-4 w-4" /> Retos con Cámara
                    </button>
                    <button
                      onClick={() => { setStudentTab("historial"); setActiveChallenge(null); loadProfileAndData(userId, userEmail); }}
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition",
                        studentTab === "historial" ? "bg-ink text-white" : "bg-cream text-muted-ink hover:text-ink"
                      )}
                    >
                      <History className="h-4 w-4" /> Mi Historial ({myResults.length})
                    </button>
                  </div>

                  {studentTab === "retos" && !activeChallenge && (
                    <div className="grid gap-3 sm:grid-cols-3">
                      {CHALLENGES.map((ch) => (
                        <div
                          key={ch.id}
                          className="flex flex-col justify-between rounded-2xl border border-stone-line bg-paper p-4 transition hover:border-ink hover:shadow-card"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-3xl">{ch.emoji}</span>
                              <span className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
                                {ch.duracionSeg}s
                              </span>
                            </div>
                            <h4 className="font-display mt-3 text-[15px] font-extrabold leading-snug">{ch.titulo}</h4>
                            <p className="mt-1 text-[12px] text-muted-ink">{ch.subtitulo}</p>
                          </div>
                          <button
                            onClick={() => setActiveChallenge(ch)}
                            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-ink py-2.5 text-[12.5px] font-bold text-lime-pop transition hover:bg-moss"
                          >
                            <Camera className="h-3.5 w-3.5" /> Iniciar reto
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {studentTab === "retos" && activeChallenge && (
                    <MotionLab
                      userId={userId}
                      challenge={activeChallenge}
                      onSaved={() => loadProfileAndData(userId, userEmail)}
                      onBack={() => setActiveChallenge(null)}
                    />
                  )}

                  {studentTab === "historial" && (
                    <div className="space-y-2.5">
                      {loadingData ? (
                        <div className="py-8 text-center">
                          <Loader2 className="mx-auto h-6 w-6 animate-spin text-emerald-glow" />
                        </div>
                      ) : myResults.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-stone-line p-8 text-center">
                          <Trophy className="mx-auto h-8 w-8 text-muted-ink" />
                          <p className="mt-2 text-[14px] font-bold">Aún no tienes pruebas registradas</p>
                          <p className="mt-1 text-[12.5px] text-muted-ink">
                            Elige un reto en la pestaña "Retos con Cámara" y guarda tu primera marca.
                          </p>
                        </div>
                      ) : (
                        myResults.map((r) => (
                          <div
                            key={r.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-stone-line bg-paper p-4"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[14px] text-ink">{r.ejercicio}</span>
                                <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-extrabold text-moss">
                                  {r.puntuacion}/100 pts
                                </span>
                              </div>
                              <p className="mt-1 text-[12.5px] text-muted-ink">{r.feedback}</p>
                              <p className="mt-1 text-[11px] text-muted-ink/70">
                                {new Date(r.created_at).toLocaleString("es-ES", {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                                })}
                              </p>
                            </div>
                            <div className="shrink-0 text-left sm:text-right">
                              <span className="font-display text-lg font-extrabold text-emerald-glow">
                                {r.repeticiones}
                              </span>
                              <span className="block text-[11px] text-muted-ink">marca registrada</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-5">
                  {!perfil.codigo_clase ? (
                    <form onSubmit={handleSaveClassSettings} className="space-y-3 rounded-2xl border border-emerald-glow/40 bg-mint/60 p-4">
                      <p className="text-[13.5px] font-extrabold text-ink">Configura tu centro y Código de Clase</p>
                      <p className="text-[12px] text-muted-ink">
                        Solo los alumnos que se registren con este código aparecerán en tu aula.
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={editSchoolName}
                          onChange={(e) => setEditSchoolName(e.target.value)}
                          placeholder="Nombre del colegio (ej. CEIP Cantos Altos)"
                          className="rounded-xl border border-stone-line bg-white px-3.5 py-2 text-[13px]"
                        />
                        <input
                          type="text"
                          value={editClassCode}
                          onChange={(e) => setEditClassCode(e.target.value.toUpperCase())}
                          placeholder="Código de aula (ej. CANTOS-4B)"
                          className="rounded-xl border border-stone-line bg-white px-3.5 py-2 font-mono text-[13px] uppercase"
                        />
                      </div>
                      <button
                        disabled={savingClass}
                        className="rounded-full bg-ink px-5 py-2 text-[12.5px] font-bold text-lime-pop"
                      >
                        Guardar aula
                      </button>
                    </form>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-glow/30 bg-mint/50 px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <KeyRound className="h-5 w-5 text-moss" />
                        <div>
                          <p className="text-[11.5px] font-semibold text-muted-ink">
                            {perfil.colegio || "Centro educativo"} · Comparte este código con tus alumnos:
                          </p>
                          <p className="font-mono text-[15px] font-extrabold text-ink">{perfil.codigo_clase}</p>
                        </div>
                      </div>
                      <button
                        onClick={copyClassCode}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold text-ink border border-stone-line hover:border-ink"
                      >
                        {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-glow" /> : <Copy className="h-3.5 w-3.5" />}
                        {copiedCode ? "Copiado" : "Copiar código"}
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3 rounded-2xl bg-ink p-4 text-center text-white">
                    <div className="rounded-xl bg-white/10 p-3">
                      <p className="font-display text-xl font-extrabold text-lime-pop">{classStudents.length}</p>
                      <p className="text-[11px] text-white/70">Alumnos en mi clase</p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-3">
                      <p className="font-display text-xl font-extrabold text-lime-pop">{classResults.length}</p>
                      <p className="text-[11px] text-white/70">Pruebas de mi grupo</p>
                    </div>
                    {isSuperAdmin ? (
                      <div className="rounded-xl bg-white/10 p-3">
                        <p className="font-display text-xl font-extrabold text-lime-pop">{solicitudes.length}</p>
                        <p className="text-[11px] text-white/70">Solicitudes de centros</p>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-white/10 p-3">
                        <p className="font-display text-xl font-extrabold text-lime-pop">
                          {classResults.length > 0
                            ? Math.round(
                                classResults.reduce((acc, r) => acc + (r.puntuacion || 0), 0) / classResults.length
                              )
                            : 0}
                          /100
                        </p>
                        <p className="text-[11px] text-white/70">Media de mi clase</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setTeacherTab("resultados")}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition",
                          teacherTab === "resultados" ? "bg-ink text-white" : "bg-cream text-muted-ink hover:text-ink"
                        )}
                      >
                        <Users className="h-4 w-4" /> Alumnos de mi clase ({classResults.length})
                      </button>
                      {isSuperAdmin && (
                        <button
                          onClick={() => setTeacherTab("solicitudes")}
                          className={cn(
                            "flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition",
                            teacherTab === "solicitudes" ? "bg-ink text-white" : "bg-cream text-muted-ink hover:text-ink"
                          )}
                        >
                          <School className="h-4 w-4" /> Solicitudes centros ({solicitudes.length})
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {filteredTeacherResults.length > 0 && (
                        <button
                          onClick={exportClassCsv}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-mint px-4 py-2 text-[12.5px] font-bold text-moss hover:bg-mint-deep"
                        >
                          <Download className="h-3.5 w-3.5" /> Exportar acta (.csv)
                        </button>
                      )}
                      <button
                        onClick={() => loadProfileAndData(userId, userEmail)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-cream px-4 py-2 text-[12.5px] font-bold hover:bg-stone-line"
                      >
                        <Activity className="h-3.5 w-3.5 text-emerald-glow" /> Actualizar
                      </button>
                    </div>
                  </div>

                  {teacherTab === "resultados" || !isSuperAdmin ? (
                    <>
                      <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
                        <input
                          type="text"
                          value={teacherFilter}
                          onChange={(e) => setTeacherFilter(e.target.value)}
                          placeholder="Filtrar por alumno de mi clase o ejercicio…"
                          className="w-full rounded-full border border-stone-line bg-paper pl-10 pr-4 py-2 text-[13px] outline-none focus:border-emerald-glow"
                        />
                      </div>

                      {loadingData ? (
                        <div className="py-10 text-center">
                          <Loader2 className="mx-auto h-7 w-7 animate-spin text-emerald-glow" />
                        </div>
                      ) : filteredTeacherResults.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-stone-line p-8 text-center">
                          <Users className="mx-auto h-8 w-8 text-muted-ink" />
                          <p className="mt-2 text-[14px] font-bold">Sin resultados registrados en esta aula</p>
                          <p className="mt-1 text-[12.5px] text-muted-ink">
                            Cuando los alumnos registrados con el código{" "}
                            <strong className="font-mono text-ink">{perfil.codigo_clase || "de tu clase"}</strong>{" "}
                            completen retos con cámara, sus marcas aparecerán aquí.
                          </p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto rounded-2xl border border-stone-line">
                          <table className="w-full text-left text-[13px]">
                            <thead className="bg-cream text-[11.5px] uppercase tracking-wider text-muted-ink">
                              <tr>
                                <th className="px-4 py-3">Alumno/a</th>
                                <th className="px-4 py-3">Reto / Ejercicio</th>
                                <th className="px-4 py-3">Marca</th>
                                <th className="px-4 py-3">Nota</th>
                                <th className="px-4 py-3">Fecha</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-line bg-white">
                              {filteredTeacherResults.map((r) => (
                                <tr key={r.id} className="hover:bg-paper">
                                  <td className="px-4 py-3 font-bold text-ink">
                                    {r.perfiles?.nombre || "Alumno/a"}
                                  </td>
                                  <td className="px-4 py-3">
                                    <span className="font-medium">{r.ejercicio}</span>
                                    <span className="block text-[11px] text-muted-ink">{r.feedback}</span>
                                  </td>
                                  <td className="px-4 py-3 font-mono font-bold">{r.repeticiones}</td>
                                  <td className="px-4 py-3">
                                    <span className="rounded-full bg-mint px-2.5 py-1 text-[11.5px] font-extrabold text-moss">
                                      {r.puntuacion}/100
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 text-[11px] text-muted-ink whitespace-nowrap">
                                    {new Date(r.created_at).toLocaleDateString("es-ES")}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="space-y-3">
                      {loadingData ? (
                        <div className="py-10 text-center">
                          <Loader2 className="mx-auto h-7 w-7 animate-spin text-emerald-glow" />
                        </div>
                      ) : solicitudes.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-stone-line p-8 text-center">
                          <School className="mx-auto h-8 w-8 text-muted-ink" />
                          <p className="mt-2 text-[14px] font-bold">Aún no hay solicitudes recibidas</p>
                          <p className="mt-1 text-[12.5px] text-muted-ink">
                            Solo tú como administradora ves esta bandeja cuando un centro o familia solicita información.
                          </p>
                        </div>
                      ) : (
                        solicitudes.map((s) => (
                          <div key={s.id} className="rounded-2xl border border-stone-line bg-paper p-4 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="font-display text-[15px] font-extrabold text-ink">{s.centro}</span>
                                <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-bold text-moss">
                                  {s.alumnos} alumnos
                                </span>
                              </div>
                              <span className="text-[11.5px] text-muted-ink">
                                {new Date(s.created_at).toLocaleString("es-ES", { dateStyle: "medium", timeStyle: "short" })}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-4 text-[12.5px] text-ink/80">
                              <span><strong>Contacto:</strong> {s.contacto}</span>
                              <span className="inline-flex items-center gap-1"><Mail className="h-3.5 w-3.5 text-emerald-glow" /> {s.email}</span>
                              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-emerald-glow" /> {s.ciudad}</span>
                            </div>
                            {s.mensaje && (
                              <p className="rounded-xl bg-white p-3 text-[12.5px] text-muted-ink border border-stone-line/60">
                                “{s.mensaje}”
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- INTERACTIVE ACTIVE BREAK & WEB CHALLENGES LAUNCHER MODAL ---------- */
export function DownloadModal({
  open,
  tool,
  onClose,
  onOpenDashboard,
}: {
  open: boolean;
  tool: string | null;
  onClose: () => void;
  onOpenDashboard: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      setSecondsLeft(180);
      setRunning(false);
      setFinished(false);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Herramientas interactivas MotriTech"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-moss to-ink px-6 py-5 text-white">
              <p className="flex items-center gap-2.5 font-display text-[16px] font-extrabold">
                <Timer className="h-5 w-5 text-lime-pop" />
                {tool ? tool : "Herramientas Interactivas MotriTech"}
              </p>
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-2xl border border-emerald-glow/30 bg-mint/60 p-5 text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11.5px] font-bold text-moss">
                  <MonitorPause className="h-3.5 w-3.5 text-emerald-glow" /> Pausa Activa en vivo
                </div>
                <p className="font-display mt-2 text-lg font-extrabold text-ink">
                  {finished ? "¡Hora de levantarse y moverse! ⚡" : "Temporizador de descanso digital"}
                </p>
                <p className="mt-1 text-[12.5px] text-muted-ink">
                  {finished
                    ? "Has completado el bloque sentado. Lanza ahora un reto con cámara para sumar puntos."
                    : "Inicia la cuenta atrás mientras estudias o usas pantallas. Al acabar te avisaremos para hacer un reto."}
                </p>

                <div className="mx-auto my-4 grid h-28 w-28 place-items-center rounded-full border-[6px] border-emerald-glow bg-white shadow-sm">
                  <span className="font-display text-3xl font-extrabold text-ink">
                    {mins}:{secs}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {!finished ? (
                    <>
                      <button
                        onClick={() => setRunning((r) => !r)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-bold text-lime-pop transition hover:bg-moss"
                      >
                        {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        {running ? "Pausar" : "Iniciar 3 min"}
                      </button>
                      <button
                        onClick={() => {
                          setSecondsLeft(10);
                          setRunning(true);
                          setFinished(false);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-4 py-2.5 text-[12.5px] font-bold text-ink hover:border-ink"
                      >
                        Demo rápida (10s)
                      </button>
                      <button
                        onClick={() => {
                          setRunning(false);
                          setSecondsLeft(180);
                          setFinished(false);
                        }}
                        aria-label="Reiniciar"
                        className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-white text-ink hover:border-ink"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={onOpenDashboard}
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-glow px-6 py-3 text-[13.5px] font-extrabold text-white shadow-md transition hover:bg-moss"
                    >
                      <Sparkles className="h-4 w-4" /> Abrir reto con cámara ahora
                    </button>
                  )}
                </div>
              </div>

              <button
                onClick={onOpenDashboard}
                className="group flex w-full items-center gap-4 rounded-2xl border border-stone-line bg-paper p-4 text-left transition hover:border-ink hover:shadow-card"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-lime-pop">
                  <Smartphone className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <strong className="block text-[14.5px] text-ink">Retos Interactivos Web · Cámara IA</strong>
                  <span className="text-[12.5px] text-muted-ink">
                    Abre el laboratorio motor directamente en tu navegador sin descargar ninguna aplicación.
                  </span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream transition group-hover:bg-ink group-hover:text-lime-pop">
                  <Camera className="h-4 w-4" />
                </span>
              </button>

              <p className="flex items-start gap-2 pt-1 text-[12px] leading-relaxed text-muted-ink">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-glow" />
                Todas las herramientas funcionan directamente desde la web sin descargas externas ni rastreo. El análisis postural con cámara se ejecuta en local y solo guarda las métricas numéricas en tu perfil.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
