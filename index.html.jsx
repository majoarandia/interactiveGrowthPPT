import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  BarChart3,
  Calendar,
  ClipboardList,
  FileText,
  Library,
  Home,
  HelpCircle,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  Receipt,
  CreditCard,
  ArrowRight,
  Zap,
  Link2,
  Globe,
  Target,
} from "lucide-react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* ---------------- Brand tokens (from reference image) ---------------- */
const ORANGE = "#ff5f14";
const ORANGE_LIGHT = "#ff8a4c";
const ORANGE_DARK = "#b3430f";
const PEACH = "#f5edeb";
const GREEN = "#16a34a";
const YELLOW = "#f59e0b";
const RED = "#dc2626";
const heroGrad = { background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_LIGHT})` };

/* ---------------- Slide durations (ms) — ~4.6 min total ---------------- */
const DURATIONS = [15000, 40000, 30000, 60000, 70000, 40000, 20000];

/* ---------------- Helpers ---------------- */
function useCountUp(target, active, duration = 1600, delay = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    let raf;
    let start = null;
    const tick = (t) => {
      if (start === null) start = t;
      const elapsed = t - start - delay;
      if (elapsed < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration, delay]);
  return val;
}

const fmtMoney = (n) =>
  "$" + Math.round(n).toLocaleString("en-US");

/* ---------------- Semáforo ---------------- */
function accuracyColor(acc) {
  if (acc >= 99) return GREEN;
  if (acc >= 90) return YELLOW;
  return RED;
}
function accuracyLabel(acc) {
  if (acc >= 99) return "Excelente";
  if (acc >= 90) return "Atención";
  return "Crítico";
}

/* ======================================================================
   SLIDE 1 — Portada
====================================================================== */
function SlideCover({ active }) {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ background: PEACH }}>
      <div
        className="rounded-2xl text-white shadow-lg px-16 py-14 max-w-4xl w-11/12 text-center relative overflow-hidden"
        style={heroGrad}
      >
        <div
          className={`transition-all duration-1000 ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <BarChart3 size={44} strokeWidth={2.2} />
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">Marketing Ops Suite</h1>
          <p className="text-xl font-medium text-white/90 mb-2">
            Control de ejecución y planeación presupuestaria
          </p>
          <p className="text-white/75">
            POs · Facturas · Accuracy · Vendors — todo en un solo lugar, semaforizado y en tiempo real.
          </p>
        </div>
        <div
          className={`mt-10 flex justify-center gap-3 transition-all duration-1000 delay-500 ${active ? "opacity-100" : "opacity-0"}`}
        >
          {[Home, Calendar, BarChart3, ClipboardList, FileText, Library].map((Icon, i) => (
            <div
              key={i}
              className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center"
              style={{ transitionDelay: `${600 + i * 120}ms` }}
            >
              <Icon size={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   SLIDE 2 — Calendario con alertas
====================================================================== */
function SlideCalendar({ active }) {
  // Mayo 2026: 1 de mayo = viernes → offset 4 (Lun-based)
  const daysInMonth = 31;
  const offset = 4;
  const events = { 5: "campaign", 12: "campaign", 19: "campaign", 27: "campaign" };
  const alertDays = { 8: "po", 15: "contract", 22: "po" };
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (!active) {
      setRevealed(0);
      return;
    }
    const iv = setInterval(() => setRevealed((r) => Math.min(r + 4, daysInMonth)), 90);
    return () => clearInterval(iv);
  }, [active]);

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="w-full h-full flex items-center justify-center gap-10 px-14" style={{ background: PEACH }}>
      {/* Calendar card */}
      <div className="bg-white rounded-xl shadow-sm p-8 w-[520px]">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={heroGrad}>
            <Calendar size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">Marketing Calendar</h2>
            <p className="text-sm text-gray-500">Mayo 2026 — eventos y alertas en un vistazo</p>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-400 mb-1">
          {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            const shown = d !== null && d <= revealed;
            const isEvent = d && events[d];
            const isAlert = d && alertDays[d];
            return (
              <div
                key={i}
                className={`h-11 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                  d === null ? "" : shown ? "opacity-100 scale-100" : "opacity-0 scale-75"
                } ${isAlert && shown ? "animate-pulse text-white font-bold" : ""}`}
                style={{
                  background:
                    d === null
                      ? "transparent"
                      : isAlert
                      ? alertDays[d] === "po"
                        ? RED
                        : YELLOW
                      : isEvent
                      ? "rgba(255,95,20,0.15)"
                      : "#faf7f6",
                  color: isAlert ? "#fff" : isEvent ? ORANGE : "#374151",
                }}
              >
                {d}
              </div>
            );
          })}
        </div>
      </div>

      {/* Alerts panel */}
      <div className="w-[380px] space-y-4">
        <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
          <Zap size={18} style={{ color: ORANGE }} /> Action Alerts
        </h3>
        {[
          {
            icon: Receipt,
            color: RED,
            title: "PO sin factura 30+ días",
            desc: "2 órdenes de compra siguen sin factura asociada.",
            delay: 800,
          },
          {
            icon: Clock,
            color: YELLOW,
            title: "Contrato expirando < 4 meses",
            desc: "1 vendor requiere renovación con Procurement.",
            delay: 1400,
          },
          {
            icon: CheckCircle2,
            color: GREEN,
            title: "Campañas del mes",
            desc: "4 hitos de campaña programados y al día.",
            delay: 2000,
          },
        ].map((a, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl shadow-sm p-4 flex items-start gap-3 border-l-4 transition-all duration-700 ${
              active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
            style={{ borderColor: a.color, transitionDelay: active ? `${a.delay}ms` : "0ms" }}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${i < 2 ? "animate-pulse" : ""}`}
              style={{ background: `${a.color}20`, color: a.color }}
            >
              <a.icon size={18} />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">{a.title}</p>
              <p className="text-xs text-gray-500">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================================
   SLIDE 3 — Quick Links
====================================================================== */
function SlideQuickLinks({ active }) {
  const links = [
    { icon: ClipboardList, title: "Creation of PRs", desc: "Formulario Monday para nuevas Purchase Requests." },
    { icon: Receipt, title: "Creation of Invoices", desc: "Alta de facturas directamente en Monday." },
    { icon: FileText, title: "Creation of Offline Accruals", desc: "Registro de accruals offline en un clic." },
    { icon: Globe, title: "ProOne", desc: "Portal de compras corporativo DiDi." },
    { icon: Link2, title: "WHD (Online Accruals)", desc: "Accruals online en el ERP de DiDi." },
  ];
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16" style={{ background: PEACH }}>
      <div
        className={`rounded-xl text-white px-8 py-6 mb-8 w-full max-w-4xl transition-all duration-700 ${
          active ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
        style={heroGrad}
      >
        <h2 className="text-3xl font-extrabold">Quick Links</h2>
        <p className="text-white/85">Todos los accesos operativos del día a día, a un clic desde el Home.</p>
      </div>
      <div className="grid grid-cols-3 gap-5 w-full max-w-4xl">
        {links.map((l, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl shadow-sm p-5 flex flex-col gap-3 transition-all duration-500 ${
              active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: active ? `${400 + i * 250}ms` : "0ms" }}
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white" style={heroGrad}>
              <l.icon size={22} />
            </div>
            <div>
              <p className="font-bold text-gray-900">{l.title}</p>
              <p className="text-xs text-gray-500 mt-1">{l.desc}</p>
            </div>
            <button
              className="mt-auto self-start text-white text-sm font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5"
              style={{ background: ORANGE }}
            >
              Open <ExternalLink size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================================
   SLIDE 4 — Accuracy Report
====================================================================== */
const CHART_DATA = [
  { mes: "Ene", FCST: 62000, ACT: 61200 },
  { mes: "Feb", FCST: 71000, ACT: 69800 },
  { mes: "Mar", FCST: 65500, ACT: 66900 },
  { mes: "Abr", FCST: 80400, ACT: 78100 },
  { mes: "May", FCST: 378682 / 5, ACT: 378682 / 5 },
];

function SlideAccuracy({ active }) {
  const [mode, setMode] = useState("fcst");
  const forecast = useCountUp(378682, active, 1800, 300);
  const actual = useCountUp(378682, active, 1800, 500);
  const accuracy = useCountUp(100, active, 1800, 700);
  const accColor = accuracyColor(accuracy);

  // auto-toggle FCST↔IP mid-slide to demo the dual view
  useEffect(() => {
    if (!active) {
      setMode("fcst");
      return;
    }
    const t1 = setTimeout(() => setMode("ip"), 25000);
    const t2 = setTimeout(() => setMode("fcst"), 40000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active]);

  const chartData = CHART_DATA.map((d) => ({
    mes: d.mes,
    Base: mode === "fcst" ? d.FCST : Math.round(d.FCST * 0.96),
    Actual: d.ACT,
  }));

  return (
    <div className="w-full h-full flex flex-col px-14 py-8" style={{ background: PEACH }}>
      {/* Header + toggle */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white" style={heroGrad}>
            <BarChart3 size={22} />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">Accuracy Report</h2>
            <p className="text-sm text-gray-500">Control de ejecución y planeación presupuestaria</p>
          </div>
        </div>
        {/* Dual view toggle */}
        <div className="bg-white rounded-xl shadow-sm p-1 flex text-sm font-semibold">
          <button
            onClick={() => setMode("fcst")}
            className="px-4 py-2 rounded-lg transition-colors"
            style={mode === "fcst" ? { background: ORANGE, color: "#fff" } : { color: "#6b7280" }}
          >
            FCST vs ACTUAL
          </button>
          <button
            onClick={() => setMode("ip")}
            className="px-4 py-2 rounded-lg transition-colors"
            style={mode === "ip" ? { background: ORANGE, color: "#fff" } : { color: "#6b7280" }}
          >
            IP vs ACTUAL
          </button>
        </div>
      </div>

      {/* Segmentation chips */}
      <div className="flex gap-2 mb-4 text-xs font-semibold">
        {["Equipo: BR Growth", "Owner: M. Arandia", "País: Brasil", "Proyecto: Always-On", "Mayo 2026"].map((f, i) => (
          <span
            key={i}
            className={`px-3 py-1.5 rounded-full bg-white shadow-sm text-gray-600 transition-all duration-500 ${
              active ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: `${900 + i * 150}ms` }}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="flex gap-5 flex-1 min-h-0">
        {/* Left: KPIs + formula */}
        <div className="w-[360px] flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl shadow-sm p-4">
              <p className="text-[10px] font-bold tracking-wider text-gray-400 flex items-center gap-1">
                {mode === "fcst" ? "FORECAST TOTAL" : "IP TOTAL"} <HelpCircle size={11} />
              </p>
              <p className="text-2xl font-extrabold mt-1" style={{ color: ORANGE }}>
                {fmtMoney(forecast)}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4">
              <p className="text-[10px] font-bold tracking-wider text-gray-400 flex items-center gap-1">
                ACTUAL TOTAL <HelpCircle size={11} />
              </p>
              <p className="text-2xl font-extrabold mt-1" style={{ color: ORANGE }}>
                {fmtMoney(actual)}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-gray-400">ACCURACY</p>
              <p className="text-3xl font-extrabold" style={{ color: accColor }}>
                {accuracy.toFixed(0)}%
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold tracking-wider text-gray-400">INDICADOR</p>
              <p className="text-xl font-extrabold flex items-center gap-2 justify-end" style={{ color: accColor }}>
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: accColor }} />
                {accuracyLabel(accuracy)}
              </p>
            </div>
          </div>
          {/* Semáforo rules */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-2">SEMÁFORO GLOBAL</p>
            <div className="flex gap-2 text-[11px] font-bold text-white text-center">
              <span className="flex-1 rounded-lg py-1.5" style={{ background: GREEN }}>≥ 99%</span>
              <span className="flex-1 rounded-lg py-1.5" style={{ background: YELLOW }}>90–99%</span>
              <span className="flex-1 rounded-lg py-1.5" style={{ background: RED }}>&lt; 90%</span>
            </div>
          </div>
          {/* Formula */}
          <div className="rounded-xl p-4 text-white" style={heroGrad}>
            <p className="text-[10px] font-bold tracking-wider text-white/80 mb-1">FÓRMULA</p>
            <p className="font-mono text-sm font-bold">
              accuracy = (1 − |base − compare| / base) × 100
            </p>
            <p className="text-[11px] text-white/80 mt-1">
              base = Σ {mode === "fcst" ? "FCST" : "IP"} · compare = Σ Actual
            </p>
          </div>
        </div>

        {/* Right: chart */}
        <div className="flex-1 bg-white rounded-xl shadow-sm p-5 min-h-0">
          <p className="font-bold text-gray-900 mb-2 text-sm">
            Variación mensual — {mode === "fcst" ? "Forecast" : "Initial Plan"} vs Actual
          </p>
          <ResponsiveContainer width="100%" height="88%">
            <ComposedChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9e6" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => fmtMoney(v)} />
              <Legend />
              <Bar dataKey="Base" fill={ORANGE_LIGHT} radius={[6, 6, 0, 0]} />
              <Line dataKey="Actual" stroke={ORANGE_DARK} strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   SLIDE 5 — PO + Facturación (flujo animado)
====================================================================== */
function SlidePOFlow({ active }) {
  const [step, setStep] = useState(-1);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!active) {
      setStep(-1);
      setPct(0);
      return;
    }
    setStep(0);
    const iv = setInterval(() => setStep((s) => (s >= 3 ? 3 : s + 1)), 4000);
    return () => clearInterval(iv);
  }, [active]);

  // % facturado bar fills once invoice step reached
  useEffect(() => {
    if (step < 2) return;
    let raf;
    let start = null;
    const tick = (t) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / 3000, 1);
      setPct(78 * (1 - Math.pow(1 - p, 2)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const steps = [
    { icon: ClipboardList, title: "PO aprobada", desc: "La orden de compra queda registrada con monto y proveedor." },
    { icon: Calendar, title: "Impacto en periodo", desc: "El committed golpea el mes presupuestado correspondiente." },
    { icon: Receipt, title: "Factura", desc: "Se asocia la factura al PO — total o parcial." },
    { icon: CreditCard, title: "Pago", desc: "100% del PO o el % de Good Receive facturado." },
  ];

  const pendingPOs = [
    { po: "PO-2231", vendor: "MediaCo BR", status: "Sin factura 34 días", color: RED },
    { po: "PO-2245", vendor: "AgencyX", status: "Facturada — pendiente pago", color: YELLOW },
    { po: "PO-2250", vendor: "PrintPro", status: "Pagada 100%", color: GREEN },
  ];

  return (
    <div className="w-full h-full flex flex-col px-14 py-8" style={{ background: PEACH }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white" style={heroGrad}>
          <ClipboardList size={22} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">PO Tracker + Invoice Tracking</h2>
          <p className="text-sm text-gray-500">Del compromiso al pago: un solo flujo, sin hojas sueltas.</p>
        </div>
      </div>

      {/* Flow diagram */}
      <div className="flex items-stretch gap-0 mb-8">
        {steps.map((s, i) => {
          const on = step >= i;
          const current = step === i;
          return (
            <React.Fragment key={i}>
              <div
                className={`flex-1 bg-white rounded-xl shadow-sm p-5 transition-all duration-700 ${
                  on ? "opacity-100 translate-y-0" : "opacity-30 translate-y-2"
                } ${current ? "ring-2" : ""}`}
                style={current ? { boxShadow: `0 0 0 2px ${ORANGE}` } : {}}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-colors duration-500 ${
                    current ? "animate-pulse" : ""
                  }`}
                  style={{ background: on ? ORANGE : "#e5e0dd", color: on ? "#fff" : "#9ca3af" }}
                >
                  <s.icon size={22} />
                </div>
                <p className="font-bold text-gray-900">{s.title}</p>
                <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="flex items-center px-2">
                  <ArrowRight
                    size={26}
                    className="transition-colors duration-500"
                    style={{ color: step > i ? ORANGE : "#d6cfcb" }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="flex gap-6 flex-1">
        {/* % facturado */}
        <div className="flex-1 bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-baseline mb-3">
            <p className="font-bold text-gray-900">% Facturado del total comprometido</p>
            <p className="text-2xl font-extrabold" style={{ color: ORANGE }}>
              {pct.toFixed(0)}%
            </p>
          </div>
          <div className="h-5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${pct}%`, ...heroGrad, transition: "width 120ms linear" }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Facturado: {fmtMoney(760673 * (pct / 100))}</span>
            <span>Comprometido: $760,673</span>
          </div>
          <p className="text-xs text-gray-400 mt-4">
            El pago puede aplicar al 100% del PO o al porcentaje de Good Receive facturado.
          </p>
        </div>

        {/* Pending POs */}
        <div className="w-[400px] bg-white rounded-xl shadow-sm p-6">
          <p className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <AlertTriangle size={16} style={{ color: ORANGE }} /> POs que requieren acción
          </p>
          <div className="space-y-2">
            {pendingPOs.map((p, i) => (
              <div
                key={i}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 transition-all duration-500 ${
                  active && step >= 1 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
                } ${p.color === RED ? "animate-pulse" : ""}`}
                style={{
                  background: `${p.color}12`,
                  transitionDelay: `${i * 300}ms`,
                }}
              >
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    {p.po} <span className="font-medium text-gray-500">· {p.vendor}</span>
                  </p>
                  <p className="text-xs font-semibold" style={{ color: p.color }}>
                    {p.status}
                  </p>
                </div>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   SLIDE 6 — Vendors Library
====================================================================== */
function SlideVendors({ active }) {
  const red = useCountUp(3, active, 1400, 300);
  const yellow = useCountUp(5, active, 1400, 600);
  const green = useCountUp(14, active, 1400, 900);

  const kpis = [
    { n: red, label: "ALZAR MANO A PROCUREMENT", rule: "Sin fecha o < 30 días", color: RED, icon: AlertTriangle },
    { n: yellow, label: "PRÓXIMO A VENCER", rule: "≤ 90 días", color: YELLOW, icon: Clock },
    { n: green, label: "VIGENTE", rule: "> 90 días", color: GREEN, icon: CheckCircle2 },
  ];

  const rows = [
    { vendor: "MediaCo BR", days: 12, color: RED },
    { vendor: "AgencyX", days: 74, color: YELLOW },
    { vendor: "PrintPro", days: 240, color: GREEN },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16" style={{ background: PEACH }}>
      <div className="flex items-center gap-3 mb-8 self-start">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white" style={heroGrad}>
          <Library size={22} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">Vendors Library</h2>
          <p className="text-sm text-gray-500">Contratos y contactos, semaforizados por fecha de expiración.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-4xl mb-8">
        {kpis.map((k, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl shadow-sm p-6 border-t-4 transition-all duration-700 ${
              active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ borderColor: k.color, transitionDelay: active ? `${i * 250}ms` : "0ms" }}
          >
            <div className="flex items-center justify-between mb-2">
              <k.icon size={22} style={{ color: k.color }} />
              <span className="text-4xl font-extrabold" style={{ color: k.color }}>
                {Math.round(k.n)}
              </span>
            </div>
            <p className="font-bold text-gray-900 text-sm">{k.label}</p>
            <p className="text-xs text-gray-500 mt-1">Regla: {k.rule}</p>
          </div>
        ))}
      </div>

      {/* Mini table */}
      <div className="bg-white rounded-xl shadow-sm w-full max-w-4xl overflow-hidden">
        <div className="grid grid-cols-3 text-[11px] font-bold tracking-wider text-gray-400 px-6 py-3 border-b border-gray-100">
          <span>VENDOR</span>
          <span>DÍAS RESTANTES</span>
          <span>ESTADO</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className={`grid grid-cols-3 items-center px-6 py-3 text-sm transition-all duration-500 ${
              i % 2 ? "bg-gray-50" : ""
            } ${active ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: `${1200 + i * 300}ms` }}
          >
            <span className="font-bold text-gray-900">{r.vendor}</span>
            <span className="font-mono">{r.days} días</span>
            <span
              className={`justify-self-start text-[11px] font-bold text-white px-3 py-1 rounded-full ${
                r.color === RED ? "animate-pulse" : ""
              }`}
              style={{ background: r.color }}
            >
              {r.color === RED ? "ALZAR MANO" : r.color === YELLOW ? "PRÓXIMO A VENCER" : "VIGENTE"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================================
   SLIDE 7 — Cierre
====================================================================== */
function SlideClose({ active }) {
  const points = [
    { icon: Target, text: "Todo unificado: POs, facturas, accuracy y vendors en una sola suite." },
    { icon: Zap, text: "Automatizado: alertas, cálculos y semáforos sin hojas de cálculo manuales." },
    { icon: CheckCircle2, text: "Semaforizado: verde ≥99 · amarillo 90–99 · rojo <90, siempre visible." },
  ];
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ background: PEACH }}>
      <div className="rounded-2xl text-white shadow-lg px-14 py-12 max-w-3xl w-11/12" style={heroGrad}>
        <h2
          className={`text-4xl font-extrabold mb-8 transition-all duration-700 ${
            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Marketing Ops Suite
        </h2>
        <div className="space-y-5">
          {points.map((p, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 transition-all duration-700 ${
                active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: active ? `${500 + i * 500}ms` : "0ms" }}
            >
              <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <p.icon size={22} />
              </div>
              <p className="text-lg font-semibold">{p.text}</p>
            </div>
          ))}
        </div>
        <p
          className={`mt-10 text-white/80 text-sm transition-opacity duration-1000 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "2200ms" }}
        >
          Control de ejecución y planeación presupuestaria — sin drift, sin dobles capturas.
        </p>
      </div>
    </div>
  );
}

/* ======================================================================
   MAIN — deck engine
====================================================================== */
export default function MarketingOpsSuitePresentation() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(100); // drains 100 → 0
  const elapsedRef = useRef(0);
  const lastRef = useRef(null);
  const slideRef = useRef(0);
  const pausedRef = useRef(false);
  slideRef.current = slide;
  pausedRef.current = paused;

  const goTo = useCallback((i) => {
    const n = DURATIONS.length;
    setSlide(((i % n) + n) % n);
    elapsedRef.current = 0;
    setProgress(100);
  }, []);

  useEffect(() => {
    let raf;
    const tick = (t) => {
      if (lastRef.current === null) lastRef.current = t;
      const dt = t - lastRef.current;
      lastRef.current = t;
      if (!pausedRef.current) {
        elapsedRef.current += dt;
        const dur = DURATIONS[slideRef.current];
        const p = Math.max(0, 100 - (elapsedRef.current / dur) * 100);
        setProgress(p);
        if (elapsedRef.current >= dur) {
          const next = (slideRef.current + 1) % DURATIONS.length;
          setSlide(next);
          elapsedRef.current = 0;
          setProgress(100);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const slides = [SlideCover, SlideCalendar, SlideQuickLinks, SlideAccuracy, SlidePOFlow, SlideVendors, SlideClose];
  const titles = ["Portada", "Calendario", "Quick Links", "Accuracy", "PO + Facturas", "Vendors", "Cierre"];

  return (
    <div className="w-full h-screen flex flex-col font-sans" style={{ background: PEACH }}>
      {/* Progress bar (drains) */}
      <div className="h-1.5 w-full bg-black/5">
        <div
          className="h-full"
          style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${ORANGE}, ${ORANGE_LIGHT})` }}
        />
      </div>

      {/* Slides */}
      <div className="relative flex-1 overflow-hidden">
        {slides.map((S, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              i === slide
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : i < slide
                ? "opacity-0 -translate-x-10 pointer-events-none"
                : "opacity-0 translate-x-10 pointer-events-none"
            }`}
          >
            <S active={i === slide} />
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-8 py-3 bg-white shadow-sm">
        <p className="text-xs font-semibold text-gray-400 w-40">
          {slide + 1} / {slides.length} · {titles[slide]}
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => goTo(slide - 1)}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
            aria-label="Anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setPaused((p) => !p)}
            className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-sm"
            style={{ background: ORANGE }}
            aria-label={paused ? "Reanudar" : "Pausar"}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          <button
            onClick={() => goTo(slide + 1)}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
            aria-label="Siguiente"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        {/* Dots */}
        <div className="flex gap-2 w-40 justify-end">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="h-2.5 rounded-full transition-all duration-300"
              style={{
                width: i === slide ? 22 : 10,
                background: i === slide ? ORANGE : "#d6cfcb",
              }}
              aria-label={`Ir a slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
