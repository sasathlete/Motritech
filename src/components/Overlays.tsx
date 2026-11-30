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
} from "lucide-react";
import { cn } from "../utils/cn";
import { supabase, type Perfil, type ResultadoMediaPipe, type UserRole } from "../lib/supabase";
import MotionLab, { CHALLENGES, type ChallengeDef } from "./MotionLab";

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
                  <p>Este sitio web pertenece al proyecto académico <strong>MotriTech</strong>, Trabajo de Fin de Grado adscrito a la Facultad de Ciencias de la Actividad Física y del Deporte. Responsable académico pendiente de publicación oficial en el repositorio universitario.</p>
                  <h4 className="font-bold text-ink">2. Objeto</h4>
                  <p>Divulgar la investigación sobre motricidad infantil y tecnología, ofrecer las herramientas del ecosistema (retos con cámara, pausa activa, panel docente y chatbot) y captar centros colaboradores para la muestra del estudio, sin ánimo de lucro.</p>
                  <h4 className="font-bold text-ink">3. Propiedad intelectual</h4>
                  <p>Contenidos, marca y software del proyecto para uso académico y divulgativo. Los datasets abiertos se publican bajo licencia CC BY 4.0 con atribución. Las imágenes de esta demo pertenecen a sus autores (Pexels) y se usan con fines ilustrativos.</p>
                  <h4 className="font-bold text-ink">4. Contacto</h4>
                  <p>Canal de contacto del proyecto: <strong>hola@motritech.es</strong> (buzón académico provisional). Para cuestiones de protección de datos, podrás dirigirte además al Delegado de Protección de Datos de la universidad una vez se publique la ficha oficial del estudio.</p>
                </div>
              )}
              {inner === "privacidad" && (
                <div className="space-y-4">
                  <p className="rounded-2xl bg-mint p-4 text-[13px] text-moss"><strong>Resumen en claro:</strong> solo pedimos el email del adulto que contacta. Los datos de menores se tratan anonimizados y agregados, con consentimiento parental, y nunca se venden ni se usan para publicidad.</p>
                  <h4 className="font-bold text-ink">Qué datos tratamos</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Formulario de participación:</strong> nombre y email del adulto solicitante, centro y mensaje. Base jurídica: consentimiento (art. 6.1.a RGPD).</li>
                    <li><strong>Uso del ecosistema:</strong> minutos activos, retos completados y métricas motrices, siempre <strong>anonimizadas y agregadas por centro</strong>.</li>
                    <li><strong>Visión artificial en dispositivo:</strong> el análisis con cámara se procesa localmente en el navegador y nunca se almacena vídeo ni imagen.</li>
                  </ul>
                  <h4 className="font-bold text-ink">Menores de 14 años</h4>
                  <p>Conforme al art. 8 RGPD y la LOPDGDD, la participación de menores requiere <strong>consentimiento parental verificable</strong>. Las familias firman el consentimiento informado antes de cualquier medición y pueden retirarlo en cualquier momento escribiendo al canal del proyecto.</p>
                  <h4 className="font-bold text-ink">Tus derechos</h4>
                  <p>Acceso, rectificación, supresión, oposición, limitación y portabilidad. Plazo de respuesta: máximo 1 mes. También puedes reclamar ante la AEPD (www.aepd.es).</p>
                </div>
              )}
              {inner === "cookies" && (
                <div className="space-y-4">
                  <p className="rounded-2xl bg-mint p-4 text-[13px] text-moss"><strong>Nuestra postura:</strong> esta web funciona sin cookies de rastreo. Solo usamos almacenamiento técnico para recordar tu elección de cookies y mantener tu sesión activa.</p>
                  <h4 className="font-bold text-ink">Tipos</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Técnicas (necesarias):</strong> recuerdan tu elección de cookies y el estado de la sesión. No requieren consentimiento.</li>
                    <li><strong>Medición agregada (opcional):</strong> estadísticas anónimas de visitas para mejorar la divulgación. Solo si la aceptas.</li>
                    <li><strong>No usamos</strong> cookies publicitarias, de remarketing ni de perfiles de menores.</li>
                  </ul>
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

/* ---------- REAL SUPABASE + MEDIAPIPE DASHBOARD MODAL ---------- */
export function DashboardModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState<UserRole>("alumno");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");

  // Authenticated state
  const [userId, setUserId] = useState<string | null>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);

  // Student state
  const [studentTab, setStudentTab] = useState<"retos" | "historial">("retos");
  const [activeChallenge, setActiveChallenge] = useState<ChallengeDef | null>(null);
  const [myResults, setMyResults] = useState<ResultadoMediaPipe[]>([]);

  // Teacher state
  const [allResults, setAllResults] = useState<ResultadoMediaPipe[]>([]);
  const [allProfiles, setAllProfiles] = useState<Perfil[]>([]);
  const [teacherFilter, setTeacherFilter] = useState("");
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      checkUser();
    } else {
      document.body.style.overflow = "";
      setActiveChallenge(null);
    }
  }, [open]);

  const checkUser = async () => {
    setLoadingSession(true);
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      setUserId(session.user.id);
      await loadProfileAndData(session.user.id, session.user.user_metadata);
    } else {
      setUserId(null);
      setPerfil(null);
    }
    setLoadingSession(false);
  };

  const loadProfileAndData = async (uid: string, meta?: Record<string, any>) => {
    setLoadingData(true);
    let { data: prof } = await supabase
      .from("perfiles")
      .select("*")
      .eq("id", uid)
      .single();

    if (!prof) {
      const fallbackProf: Perfil = {
        id: uid,
        nombre: meta?.nombre || "Usuario MotriTech",
        rol: (meta?.rol as UserRole) || "alumno",
      };
      await supabase.from("perfiles").upsert(fallbackProf);
      prof = fallbackProf;
    }

    setPerfil(prof);

    if (prof.rol === "profesor") {
      const [{ data: resData }, { data: profData }] = await Promise.all([
        supabase
          .from("resultados_mediapipe")
          .select("*, perfiles(nombre, rol)")
          .order("created_at", { ascending: false }),
        supabase.from("perfiles").select("*").order("created_at", { ascending: false }),
      ]);
      setAllResults((resData as ResultadoMediaPipe[]) || []);
      setAllProfiles((profData as Perfil[]) || []);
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
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            nombre: nombre.trim(),
            rol,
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
        await loadProfileAndData(data.session.user.id, { nombre: nombre.trim(), rol });
      } else {
        setAuthInfo("¡Cuenta creada! Si Supabase tiene activada la confirmación por correo, revisa tu bandeja o inicia sesión.");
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
        await loadProfileAndData(data.user.id, data.user.user_metadata);
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserId(null);
    setPerfil(null);
    setActiveChallenge(null);
    setMyResults([]);
    setAllResults([]);
  };

  const filteredTeacherResults = allResults.filter((r) => {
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
          aria-label="Panel MotriTech"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "w-full overflow-hidden rounded-3xl bg-white shadow-2xl transition-all",
              userId ? "max-w-3xl" : "max-w-md"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-ink px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <LayoutDashboard className="h-5 w-5 text-lime-pop" />
                <div>
                  <p className="font-display text-[16px] font-extrabold leading-tight">
                    {perfil
                      ? perfil.rol === "profesor"
                        ? "Panel Docente · MotriTech"
                        : "Zona Alumno · Retos Motrices"
                      : "Acceso Ecosistema MotriTech"}
                  </p>
                  {perfil && (
                    <p className="text-[11.5px] text-white/70">
                      Hola, <strong className="text-lime-pop">{perfil.nombre}</strong> · Rol:{" "}
                      <span className="uppercase">{perfil.rol}</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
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

            {/* Body */}
            <div className="max-h-[82vh] overflow-y-auto p-6">
              {loadingSession ? (
                <div className="grid place-items-center py-12 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-emerald-glow" />
                  <p className="mt-3 text-[14px] font-semibold">Conectando con MotriTech…</p>
                </div>
              ) : !userId || !perfil ? (
                /* ---------- LOGIN / REGISTER FORM ---------- */
                <div>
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

                  <form onSubmit={handleAuth} className="space-y-4">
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
                              <span className="text-[11px] opacity-75">Hacer retos y ver mi progreso</span>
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
                              <span className="text-[11px] opacity-75">Evaluar toda la clase</span>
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
                      {authMode === "login" ? "Entrar a mi panel" : "Registrarme y entrar"}
                    </button>
                  </form>
                </div>
              ) : perfil.rol === "alumno" ? (
                /* ---------- STUDENT DASHBOARD ---------- */
                <div className="space-y-5">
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
                      onClick={() => { setStudentTab("historial"); setActiveChallenge(null); loadProfileAndData(userId); }}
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
                      onSaved={() => loadProfileAndData(userId)}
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
                /* ---------- TEACHER DASHBOARD ---------- */
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-3 rounded-2xl bg-ink p-4 text-center text-white">
                    <div className="rounded-xl bg-white/10 p-3">
                      <p className="font-display text-xl font-extrabold text-lime-pop">
                        {allProfiles.filter((p) => p.rol === "alumno").length}
                      </p>
                      <p className="text-[11px] text-white/70">Alumnos registrados</p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-3">
                      <p className="font-display text-xl font-extrabold text-lime-pop">{allResults.length}</p>
                      <p className="text-[11px] text-white/70">Pruebas totales</p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-3">
                      <p className="font-display text-xl font-extrabold text-lime-pop">
                        {allResults.length > 0
                          ? Math.round(
                              allResults.reduce((acc, r) => acc + (r.puntuacion || 0), 0) / allResults.length
                            )
                          : 0}
                        /100
                      </p>
                      <p className="text-[11px] text-white/70">Media del grupo</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
                      <input
                        type="text"
                        value={teacherFilter}
                        onChange={(e) => setTeacherFilter(e.target.value)}
                        placeholder="Filtrar por nombre de alumno o ejercicio…"
                        className="w-full rounded-full border border-stone-line bg-paper pl-10 pr-4 py-2 text-[13px] outline-none focus:border-emerald-glow"
                      />
                    </div>
                    <button
                      onClick={() => loadProfileAndData(userId)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-cream px-4 py-2 text-[12.5px] font-bold hover:bg-stone-line"
                    >
                      <Activity className="h-3.5 w-3.5 text-emerald-glow" /> Actualizar datos
                    </button>
                  </div>

                  {loadingData ? (
                    <div className="py-10 text-center">
                      <Loader2 className="mx-auto h-7 w-7 animate-spin text-emerald-glow" />
                    </div>
                  ) : filteredTeacherResults.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-stone-line p-8 text-center">
                      <Users className="mx-auto h-8 w-8 text-muted-ink" />
                      <p className="mt-2 text-[14px] font-bold">Sin resultados registrados todavía</p>
                      <p className="mt-1 text-[12.5px] text-muted-ink">
                        Cuando tus alumnos completen retos con cámara desde su cuenta, aparecerán aquí al instante.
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
                              <td className="px-4 py-3 text-[11.5px] text-muted-ink whitespace-nowrap">
                                {new Date(r.created_at).toLocaleDateString("es-ES")}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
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

/* ---------- INTERACTIVE ACTIVE BREAK & APP LAUNCHER MODAL ---------- */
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
              {/* Interactive Active Break Timer */}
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

              {/* Direct Web-App & Camera Launcher */}
              <button
                onClick={onOpenDashboard}
                className="group flex w-full items-center gap-4 rounded-2xl border border-stone-line bg-paper p-4 text-left transition hover:border-ink hover:shadow-card"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-lime-pop">
                  <Smartphone className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <strong className="block text-[14.5px] text-ink">App Web MotriTech · Retos con Cámara</strong>
                  <span className="text-[12.5px] text-muted-ink">
                    Abre el laboratorio motor directamente en tu navegador (o añádelo a tu pantalla de inicio en móvil).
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
