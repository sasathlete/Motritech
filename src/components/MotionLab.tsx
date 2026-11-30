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
  };

  const detectLoop = () => {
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
