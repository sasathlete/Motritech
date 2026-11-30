import { useEffect, useMemo, useRef, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Database, Copy, Check, Radio, Download, FileJson, ShieldCheck, Lock, ArrowUpRight, Activity } from "lucide-react";

type Point = { t: string; min: number; objetivo: number };

function makeInitial(): Point[] {
  const arr: Point[] = [];
  const now = new Date();
  for (let i = 23; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 60_000);
    const h = d.getHours() + d.getMinutes() / 60;
    // simulate school-day curve
    const base = h >= 9 && h <= 14 ? 42 + Math.sin(i * 0.7) * 10 : h >= 16 && h <= 20 ? 52 + Math.sin(i * 0.5) * 12 : 18 + Math.random() * 8;
    arr.push({
      t: d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      min: Math.round(Math.max(6, base + (Math.random() - 0.5) * 10)),
      objetivo: 60,
    });
  }
  return arr;
}

export default function OpenData() {
  const [data, setData] = useState<Point[]>(makeInitial);
  const [live, setLive] = useState(true);
  const [copied, setCopied] = useState(false);
  const [tick, setTick] = useState(0);
  const timer = useRef<number | null>(null);

  const stats = useMemo(() => {
    const avg = Math.round(data.reduce((a, b) => a + b.min, 0) / data.length);
    return {
      avg,
      active: 1100 + (tick % 40) * 7 + Math.round(Math.random() * 12),
      mvpa: `${avg} min`,
      schools: 12,
      delta: "+6,4% vs semana pasada",
    };
  }, [data, tick]);

  useEffect(() => {
    if (!live) return;
    timer.current = window.setInterval(() => {
      setTick((t) => t + 1);
      setData((prev) => {
        const next = [...prev.slice(1)];
        const d = new Date();
        const last = prev[prev.length - 1]?.min ?? 40;
        const drift = (Math.random() - 0.42) * 9;
        const val = Math.max(8, Math.min(78, Math.round(last * 0.72 + 38 * 0.28 + drift)));
        next.push({ t: d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" }), min: val, objetivo: 60 });
        return next;
      });
    }, 2400);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [live]);

  const endpoint = "GET https://api.motritech.es/v1/open/actividad-media?ventana=24h&agregacion=centro";

  const copy = async () => {
    try { await navigator.clipboard.writeText(endpoint); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const downloadCsv = () => {
    const csv = "timestamp,minutos_activos_medios,objetivo_oms\n" + data.map((d) => `${d.t},${d.min},${d.objetivo}`).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "motritech-muestra-anonimizada.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <section id="open-data" className="relative overflow-hidden bg-ink py-20 md:py-28 text-white" aria-label="Open Data y transparencia">
      <div aria-hidden className="absolute inset-0 bg-dots-light opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-3xl" style={{ background: "linear-gradient(90deg,#0FA47A,#D8FF3D)" }} />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 items-start">
          <div>
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-lime-pop">
              <span className="h-px w-10 bg-lime-pop" /> 04 — Open Data · Transparencia
            </p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.1rem)] font-extrabold leading-[1.05]">
              La red está viva. <br />Y sus datos, abiertos.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">
              Publicamos la actividad media agregada por centro en tiempo real. Sin nombres, sin aulas identificables, sin rastreo: ciencia abierta que cualquiera puede auditar.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { v: stats.avg + " min", l: "Actividad media hoy" },
                { v: stats.active.toLocaleString("es-ES"), l: "Participantes activos" },
                { v: "12", l: "Centros conectados" },
                { v: stats.delta, l: "Tendencia", lime: true },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur">
                  <p className={`font-display text-[22px] font-extrabold ${s.lime ? "text-lime-pop" : ""}`}>{s.v}</p>
                  <p className="mt-0.5 text-[12px] text-white/60">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-white/12 bg-black/40 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-white/60"><FileJson className="h-4 w-4 text-lime-pop" /> Endpoint público</p>
                <button onClick={copy} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-bold transition hover:bg-white/20" aria-label="Copiar endpoint">
                  {copied ? <Check className="h-3.5 w-3.5 text-lime-pop" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>
              <code className="mt-2.5 block overflow-x-auto whitespace-nowrap rounded-xl bg-black/60 p-3.5 font-mono text-[12.5px] text-lime-pop">{endpoint}</code>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={downloadCsv} className="flex items-center gap-2 rounded-full bg-lime-pop px-5 py-2.5 text-[13px] font-bold text-ink transition hover:brightness-105">
                  <Download className="h-4 w-4" /> Dataset muestra (.csv)
                </button>
                <a href="#colegios" className="flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-[13px] font-bold transition hover:bg-white/10">
                  Documentación API <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-white/60">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-lime-pop" /> Agregado por centro · k-anonimato</span>
              <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-lime-pop" /> Sin identificadores de menores</span>
              <span className="flex items-center gap-1.5"><Database className="h-4 w-4 text-lime-pop" /> Licencia CC BY 4.0</span>
            </div>
          </div>

          {/* chart card */}
          <div className="overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.07] shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-pop text-ink"><Activity className="h-5 w-5" /></span>
                <div>
                  <p className="text-[14px] font-bold">Nivel de actividad media</p>
                  <p className="flex items-center gap-1.5 text-[12px] text-white/60">
                    <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-400 animate-pulse" : "bg-white/30"}`} />
                    {live ? "En directo · actualiza cada ~2 s" : "Pausado"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setLive(!live)}
                aria-pressed={live}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-bold transition ${live ? "bg-lime-pop text-ink" : "bg-white/10 text-white"}`}
              >
                <Radio className="h-3.5 w-3.5" /> {live ? "LIVE" : "Reanudar"}
              </button>
            </div>

            <div className="px-3 pt-4">
              <div className="h-[300px] md:h-[340px] w-full" role="img" aria-label={`Gráfico en tiempo real de actividad media, actualmente ${stats.avg} minutos`}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gAct" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D8FF3D" stopOpacity={0.85} />
                        <stop offset="100%" stopColor="#D8FF3D" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                    <XAxis dataKey="t" tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10 }} tickLine={false} axisLine={false} interval={5} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} tickLine={false} axisLine={false} domain={[0, 80]} />
                    <Tooltip
                      contentStyle={{ background: "#0C1210", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 14, color: "#fff", fontSize: 12 }}
                      labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                      formatter={(v: any, name: any) => [v + " min", name === "min" ? "Media red" : "Objetivo OMS"]}
                    />
                    <Area type="monotone" dataKey="objetivo" stroke="rgba(255,255,255,0.35)" strokeDasharray="5 5" fill="transparent" strokeWidth={1.5} name="objetivo" />
                    <Area type="monotone" dataKey="min" stroke="#D8FF3D" strokeWidth={2.5} fill="url(#gAct)" name="min" dot={false} activeDot={{ r: 4, fill: "#D8FF3D", stroke: "#0C1210" }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-[12px] text-white/60">
              <span className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-lime-pop" /> Media red</span>
                <span className="flex items-center gap-1.5"><span className="h-px w-5 bg-white/40" style={{ borderTop: "2px dashed rgba(255,255,255,0.4)" }} /> Objetivo OMS 60′</span>
              </span>
              <span>Última lectura: {data[data.length - 1]?.t} · Demo con datos simulados</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
