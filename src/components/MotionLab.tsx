import { useEffect, useRef, useState } from "react";
import { PoseLandmarker, FilesetResolver, DrawingUtils } from "@mediapipe/tasks-vision";
import { Camera, StopCircle, CheckCircle2, RotateCcw, AlertTriangle, Loader2, Award, Activity, Eye, Sun, Maximize2 } from "lucide-react";
import { supabase } from "../lib/supabase";

export interface ChallengeDef {
  id: string;
  titulo: string;
  subtitulo: string;
  emoji: string;
  metricaLabel: string;
  unidad: string;
  duracionSeg: number;
  instrucciones: string;
  objetivoTexto: string;
  criterioBiomecanico: string;
}

export const CHALLENGES: ChallengeDef[] = [
  {
    id: "sentadillas",
    titulo: "Sentadillas Controladas",
    subtitulo: "Fuerza de tren inferior y control postural",
    emoji: "🦵",
    metricaLabel: "Repeticiones válidas",
    unidad: "reps",
    duracionSeg: 30,
    instrucciones: "Colócate de cuerpo entero frente a la cámara (a unos 2 metros). Flexiona las rodillas bajando la cadera como si te sentaras en una silla y vuelve a subir.",
    objetivoTexto: "Meta: ≥ 10 sentadillas con flexión profunda (< 115°)",
    criterioBiomecanico: "Ángulo articular cadera–rodilla–tobillo < 115° en descenso y extensión > 155°.",
  },
  {
    id: "salto",
    titulo: "Salto Vertical (Potencia TGMD-3)",
    subtitulo: "Impulso explosivo y coordinación bilateral",
    emoji: "🦘",
    metricaLabel: "Saltos detectados",
    unidad: "saltos",
    duracionSeg: 25,
    instrucciones: "Sitúate de frente a la cámara donde se vean tus caderas y hombros. Flexiona ligeramente y salta hacia arriba impulsándote con ambos brazos.",
    objetivoTexto: "Meta: ≥ 6 saltos verticales con elevación clara",
    criterioBiomecanico: "Desplazamiento vertical simultáneo de ambas crestas ilíacas > 6,5% respecto a postura basal.",
  },
  {
    id: "equilibrio",
    titulo: "Equilibrio Cigüeña (Monopodal)",
    subtitulo: "Estabilidad estática y control del eje corporal",
    emoji: "🦩",
    metricaLabel: "Tiempo en equilibrio",
    unidad: "seg",
    duracionSeg: 30,
    instrucciones: "Ponte de cuerpo entero frente a la cámara. Levanta un pie del suelo flexionando la rodilla y mantén el tronco recto el máximo tiempo posible.",
    objetivoTexto: "Meta: mantener el equilibrio ≥ 15 segundos",
    criterioBiomecanico: "Diferencia vertical sostenida entre maléolos (tobillos) > 5,5% sin pérdida de eje.",
  },
];

function calcAngle(a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }) {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs((radians * 180.0) / Math.PI);
  if (angle > 180.0) angle = 360.0 - angle;
  return angle;
}

export default function MotionLab({
  userId,
  challenge,
  isDemo = false,
  onRegisterPrompt,
  onSaved,
  onBack,
}: {
  userId?: string | null;
  challenge: ChallengeDef;
  isDemo?: boolean;
  onRegisterPrompt?: () => void;
  onSaved?: () => void;
  onBack: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const effectiveDuration = isDemo ? 15 : challenge.duracionSeg;

  const [status, setStatus] = useState<"idle" | "loading_model" | "running" | "finished" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [timeLeft, setTimeLeft] = useState(effectiveDuration);
  const [count, setCount] = useState(0);
  const [bestMetric, setBestMetric] = useState(0);
  const [liveHint, setLiveHint] = useState("Pulsa Iniciar Cámara para comenzar");
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);

  const stateRef = useRef({
    stage: "up" as "up" | "down",
    reps: 0,
    minKneeAngle: 180,
    baselineHipY: null as number | null,
    peakJumpPct: 0,
    balanceFrames: 0,
    lastFrameTime: 0,
    active: false,
  });

  const stopCamera = () => {
    stateRef.current.active = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
      landmarkerRef.current?.close();
    };
  }, []);

  useEffect(() => {
    if (status !== "running") return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finishChallenge();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  const startCamera = async () => {
    setErrorMsg("");
    setSavedOk(false);
    setCount(0);
    setBestMetric(0);
    setTimeLeft(effectiveDuration);
    stateRef.current = {
      stage: "up",
      reps: 0,
      minKneeAngle: 180,
      baselineHipY: null,
      peakJumpPct: 0,
      balanceFrames: 0,
      lastFrameTime: performance.now(),
      active: true,
    };

    try {
      setStatus("loading_model");
      if (!landmarkerRef.current) {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm"
        );
        landmarkerRef.current = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numPoses: 1,
        });
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setStatus("running");
      setLiveHint("¡Cámara lista! Colócate de cuerpo entero y empieza.");
      detectLoop();
    } catch (err: any) {
      stopCamera();
      setStatus("error");
      setErrorMsg(
        err?.name === "NotAllowedError"
          ? "Has bloqueado el permiso de cámara. Actívalo en el icono del candado del navegador."
          : "No se pudo iniciar la cámara o cargar el modelo de visión. Revisa tu conexión e inténtalo de nuevo."
      );
    }
  };const detectLoop = () => {
    if (!stateRef.current.active) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const landmarker = landmarkerRef.current;

    if (video && canvas && landmarker && video.readyState >= 2) {
      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      const ctx = canvas.getContext("2d");
      const now = performance.now();
      const dt = (now - stateRef.current.lastFrameTime) / 1000;
      stateRef.current.lastFrameTime = now;

      const results = landmarker.detectForVideo(video, now);
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (results.landmarks && results.landmarks.length > 0) {
          const lm = results.landmarks[0];
          const drawingUtils = new DrawingUtils(ctx);
          drawingUtils.drawConnectors(lm, PoseLandmarker.POSE_CONNECTIONS, {
            color: "#D8FF3D",
            lineWidth: 3,
          });
          drawingUtils.drawLandmarks(lm, {
            color: "#0FA47A",
            lineWidth: 1,
            radius: 4,
          });

          const lHip = lm[23], rHip = lm[24];
          const lKnee = lm[25], rKnee = lm[26];
          const lAnkle = lm[27], rAnkle = lm[28];

          if (challenge.id === "sentadillas") {
            const angleL = calcAngle(lHip, lKnee, lAnkle);
            const angleR = calcAngle(rHip, rKnee, rAnkle);
            const avgAngle = Math.round((angleL + angleR) / 2);

            if (avgAngle < stateRef.current.minKneeAngle && avgAngle > 40) {
              stateRef.current.minKneeAngle = avgAngle;
              setBestMetric(Math.round(180 - avgAngle));
            }

            if (avgAngle < 115) {
              stateRef.current.stage = "down";
              setLiveHint(`¡Bien abajo! Ángulo rodilla: ${avgAngle}° — Sube ahora`);
            } else if (avgAngle > 155 && stateRef.current.stage === "down") {
              stateRef.current.stage = "up";
              stateRef.current.reps += 1;
              setCount(stateRef.current.reps);
              setLiveHint(`¡Repetición ${stateRef.current.reps} completada! Sigue así 💪`);
            } else if (stateRef.current.stage === "up") {
              setLiveHint(`Flexiona rodillas (< 115°). Ángulo actual: ${avgAngle}°`);
            }
          } else if (challenge.id === "salto") {
            const midHipY = (lHip.y + rHip.y) / 2;
            if (stateRef.current.baselineHipY === null) {
              stateRef.current.baselineHipY = midHipY;
            } else if (stateRef.current.stage === "up" && Math.abs(midHipY - stateRef.current.baselineHipY) < 0.03) {
              stateRef.current.baselineHipY = stateRef.current.baselineHipY * 0.92 + midHipY * 0.08;
            }

            const lift = (stateRef.current.baselineHipY - midHipY) * 100;
            if (lift > stateRef.current.peakJumpPct && lift < 45) {
              stateRef.current.peakJumpPct = Math.round(lift * 10) / 10;
              setBestMetric(Math.round(lift * 2.2));
            }

            if (lift > 6.5 && stateRef.current.stage === "up") {
              stateRef.current.stage = "down";
              stateRef.current.reps += 1;
              setCount(stateRef.current.reps);
              setLiveHint(`¡Buen salto #${stateRef.current.reps}! Elevación +${lift.toFixed(1)}% 🚀`);
            } else if (lift < 2.5 && stateRef.current.stage === "down") {
              stateRef.current.stage = "up";
              setLiveHint("Aterrizaje estable. ¡Prepárate para el siguiente salto!");
            }
          } else if (challenge.id === "equilibrio") {
            const ankleDiff = Math.abs(lAnkle.y - rAnkle.y);
            if (ankleDiff > 0.055) {
              stateRef.current.balanceFrames += dt;
              const secs = Math.round(stateRef.current.balanceFrames * 10) / 10;
              setCount(Math.floor(secs));
              setBestMetric(Math.min(100, Math.round((secs / effectiveDuration) * 100)));
              setLiveHint(`¡Equilibrio activo! ${secs.toFixed(1)}s manteniendo el pie elevado 🦩`);
            } else {
              setLiveHint("Levanta un pie del suelo para que sume el cronómetro");
            }
          }
        } else {
          setLiveHint("No te veo entero: aléjate un poco para que salga todo tu cuerpo");
        }
      }
    }

    rafRef.current = requestAnimationFrame(detectLoop);
  };const finishChallenge = () => {
    stopCamera();
    setStatus("finished");
  };

  const computeScoreAndFeedback = () => {
    const target = isDemo ? 0.5 : 1;
    if (challenge.id === "sentadillas") {
      const score = Math.min(100, Math.round((count / (10 * target)) * 80 + (bestMetric > 65 ? 20 : 10)));
      const fb =
        count >= Math.ceil(10 * target)
          ? `Excelente control motor: ${count} sentadillas válidas con flexión de ${bestMetric}°.`
          : count >= Math.ceil(5 * target)
          ? `Buen ritmo (${count} sentadillas). Intenta bajar un poco más la cadera en la próxima.`
          : `Prueba completada (${count} reps). Asegúrate de que la cámara vea tus rodillas y tobillos.`;
      return { score, fb };
    }
    if (challenge.id === "salto") {
      const score = Math.min(100, Math.round((count / (6 * target)) * 80 + Math.min(20, bestMetric)));
      const fb =
        count >= Math.ceil(6 * target)
          ? `Gran potencia explosiva: ${count} saltos verticales con impulso destacado.`
          : count >= Math.ceil(3 * target)
          ? `Buen impulso (${count} saltos). Usa el balanceo de brazos para ganar altura.`
          : `Prueba registrada (${count} saltos). Flexiona rodillas antes de despegar.`;
      return { score, fb };
    }
    const score = Math.min(100, Math.round((count / (15 * target)) * 100));
    const fb =
      count >= Math.ceil(15 * target)
        ? `Estabilidad sobresaliente: ${count} segundos en apoyo monopodal sin perder el eje.`
        : count >= Math.ceil(7 * target)
        ? `Buen control postural (${count}s). Fija la mirada en un punto para ganar estabilidad.`
        : `Equilibrio registrado (${count}s). Abre ligeramente los brazos para estabilizar.`;
    return { score, fb };
  };

  const saveResult = async () => {
    if (!userId || isDemo) return;
    setSaving(true);
    const { score, fb } = computeScoreAndFeedback();
    const { error } = await supabase.from("resultados_mediapipe").insert({
      user_id: userId,
      ejercicio: challenge.titulo,
      puntuacion: score,
      repeticiones: count,
      angulo_maximo: bestMetric,
      feedback: fb,
    });
    setSaving(false);
    if (!error) {
      setSavedOk(true);
      onSaved?.();
    } else {
      setErrorMsg("Error al guardar en la base de datos: " + error.message);
    }
  };

  const { score, fb } = computeScoreAndFeedback();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => {
            stopCamera();
            onBack();
          }}
          className="rounded-full border border-stone-line px-3.5 py-1.5 text-[12.5px] font-bold hover:bg-cream"
        >
          ← Volver
        </button>
        <div className="flex items-center gap-2">
          {isDemo && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11.5px] font-extrabold text-amber-900">
              Modo Demo · 15s (sin registro)
            </span>
          )}
          <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-bold text-moss">
            {challenge.emoji} {challenge.titulo}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-line bg-paper p-4 text-[13px] leading-relaxed text-ink/80 space-y-2.5">
        <div>
          <p className="font-bold text-ink">Protocolo de ejecución:</p>
          <p className="mt-0.5">{challenge.instrucciones}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-white p-2.5 border border-stone-line/70 text-[11.5px]">
          <div className="flex items-center gap-1.5 text-ink/80">
            <Maximize2 className="h-4 w-4 shrink-0 text-emerald-glow" />
            <span>Distancia: <strong>1,8 – 2,5 m</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-ink/80">
            <Eye className="h-4 w-4 shrink-0 text-emerald-glow" />
            <span>Encuadre: <strong>cuerpo entero</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-ink/80">
            <Sun className="h-4 w-4 shrink-0 text-emerald-glow" />
            <span>Luz frontal uniforme</span>
          </div>
        </div>
        <p className="text-[12px] font-semibold text-moss">
          Criterio biomecánico: <span className="font-normal text-muted-ink">{challenge.criterioBiomecanico}</span>
        </p>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink shadow-inner">
        <video ref={videoRef} playsInline muted className="h-full w-full -scale-x-100 object-cover" />
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover" />

        {status === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/85 p-6 text-center text-white">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime-pop text-2xl text-ink shadow-lg">
              {challenge.emoji}
            </span>
            <p className="font-display mt-3 text-lg font-extrabold">{challenge.titulo}</p>
            <p className="mt-1 max-w-xs text-[12.5px] text-white/70">
              La imagen se analiza en tiempo real en tu dispositivo. Nunca se graba ni se sube ningún vídeo.
            </p>
            <button
              onClick={startCamera}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime-pop px-6 py-3 text-[13.5px] font-extrabold text-ink transition hover:scale-105"
            >
              <Camera className="h-4 w-4" /> Activar cámara ({effectiveDuration}s)
            </button>
          </div>
        )}

        {status === "loading_model" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/90 p-6 text-center text-white">
            <Loader2 className="h-9 w-9 animate-spin text-lime-pop" />
            <p className="mt-3 text-[14px] font-bold">Cargando visión artificial MediaPipe…</p>
            <p className="mt-1 text-[12px] text-white/60">Solo tarda unos segundos la primera vez</p>
          </div>
        )}

        {status === "running" && (
          <>
            <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
              <div className="rounded-xl bg-ink/80 px-3 py-1.5 text-white backdrop-blur">
                <span className="block text-[10px] uppercase tracking-wider text-white/60">{challenge.metricaLabel}</span>
                <span className="font-display text-xl font-extrabold text-lime-pop">
                  {count} <span className="text-xs font-semibold text-white">{challenge.unidad}</span>
                </span>
              </div>
              <div className="rounded-xl bg-ink/80 px-3.5 py-1.5 text-right text-white backdrop-blur">
                <span className="block text-[10px] uppercase tracking-wider text-white/60">Tiempo</span>
                <span className="font-display text-xl font-extrabold">{timeLeft}s</span>
              </div>
            </div>
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-ink/85 px-3.5 py-2 text-center text-[12.5px] font-semibold text-white backdrop-blur">
              {liveHint}
            </div>
          </>
        )}

        {status === "finished" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/92 p-6 text-center text-white">
            <Award className="h-11 w-11 text-lime-pop" />
            <p className="font-display mt-2 text-xl font-extrabold">
              {isDemo ? "¡Demo completada!" : "¡Reto completado!"}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 w-full max-w-sm">
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="font-display text-lg font-extrabold text-lime-pop">{count}</p>
                <p className="text-[10.5px] text-white/70">{challenge.unidad}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="font-display text-lg font-extrabold text-lime-pop">{score}/100</p>
                <p className="text-[10.5px] text-white/70">Puntuación</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="font-display text-lg font-extrabold text-lime-pop">
                  {challenge.id === "sentadillas" ? `${bestMetric}°` : challenge.id === "salto" ? `${bestMetric}cm` : `${bestMetric}%`}
                </p>
                <p className="text-[10.5px] text-white/70">
                  {challenge.id === "sentadillas" ? "Flexión" : challenge.id === "salto" ? "Impulso" : "Estabilidad"}
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-[12.5px] text-white/85">{fb}</p>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 rounded-2xl bg-red-50 p-3.5 text-[12.5px] text-red-700 border border-red-200">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {status === "running" && (
        <button
          onClick={finishChallenge}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-[13.5px] font-bold text-white hover:bg-moss"
        >
          <StopCircle className="h-4 w-4 text-lime-pop" /> Terminar ahora y ver resultado
        </button>
      )}

      {status === "finished" && (
        <div className="flex flex-wrap gap-2">
          {isDemo ? (
            <button
              onClick={() => {
                stopCamera();
                onRegisterPrompt?.();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-glow py-3.5 text-[13.5px] font-bold text-white shadow-sm hover:bg-moss"
            >
              <Activity className="h-4 w-4" /> Crear cuenta para guardar mis marcas
            </button>
          ) : !savedOk ? (
            <button
              onClick={saveResult}
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-glow py-3.5 text-[13.5px] font-bold text-white shadow-sm hover:bg-moss disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Activity className="h-4 w-4" />}
              {saving ? "Guardando en Supabase…" : "Guardar resultado en mi historial"}
            </button>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-2 rounded-full bg-mint py-3 text-[13.5px] font-bold text-moss">
              <CheckCircle2 className="h-4 w-4 text-emerald-glow" /> ¡Guardado correctamente!
            </div>
          )}
          <button
            onClick={startCamera}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-stone-line px-5 py-3 text-[13px] font-bold hover:bg-cream"
          >
            <RotateCcw className="h-4 w-4" /> Repetir
          </button>
        </div>
      )}
    </div>
  );
}
