"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { getTechIconPath } from "@/lib/tech-icons";

type ElectricalSymbolKind = "pv" | "breaker" | "inverter" | "wave" | "relay" | "mcu";
type TraceStage = "dc" | "ac" | "binary" | "code" | "knowledge";

interface NormPoint {
  readonly x: number;
  readonly y: number;
}

interface CircuitTraceSpec {
  readonly id: string;
  readonly points: readonly NormPoint[];
  readonly stage: TraceStage;
  readonly packetLabel: string;
  readonly durSec: number;
  readonly delaySec: number;
}

interface ElectricalStationSpec {
  readonly id: string;
  readonly label: string;
  readonly symbol: ElectricalSymbolKind;
  readonly xPercent: number;
  readonly yPercent: number;
  readonly accent: "yellow" | "green" | "cyan" | "blue";
}

interface TechEndpointSpec {
  readonly id: string;
  readonly tech: string;
  readonly role: string;
  readonly xPercent: number;
  readonly yPercent: number;
}

const STAGE_STYLE: Record<TraceStage, { wire: string; accent: string }> = {
  dc: {
    wire: "rgba(250, 204, 21, 0.48)",
    accent: "#facc15",
  },
  ac: {
    wire: "rgba(253, 224, 71, 0.44)",
    accent: "#fde047",
  },
  binary: {
    wire: "rgba(125, 211, 252, 0.48)",
    accent: "#7dd3fc",
  },
  code: {
    wire: "rgba(107, 159, 255, 0.5)",
    accent: "#6b9fff",
  },
  knowledge: {
    wire: "rgba(139, 156, 255, 0.52)",
    accent: "#3dd68c",
  },
};

/**
 * Trazado continuo en coordenadas porcentuales (0–100) de principio a fin del documento:
 * 1) Rayos eléctricos (FV -> Protecciones / Inversor -> Relé / Bus / ESP32)
 * 2) Binario 0/1 (Bus -> Primer lenguaje de cada flujo)
 * 3) Código ({}, =>, </>) (Primer lenguaje -> Segundo lenguaje)
 * 4) Convergencia de conocimiento hacia el núcleo de Inteligencia.
 */
const CIRCUIT_TRACES: readonly CircuitTraceSpec[] = [
  // Etapa 1: Energía solar DC (Rayos verdes)
  {
    id: "pv-left-breaker",
    points: [
      { x: 15.3, y: 5.0 },
      { x: 15.3, y: 14.0 },
      { x: 12.5, y: 16.5 },
      { x: 12.5, y: 24.2 },
    ],
    stage: "dc",
    packetLabel: "bolt",
    durSec: 3.4,
    delaySec: 0,
  },
  {
    id: "pv-center-inv",
    points: [
      { x: 50.0, y: 4.6 },
      { x: 50.0, y: 23.3 },
    ],
    stage: "dc",
    packetLabel: "bolt",
    durSec: 3.2,
    delaySec: -0.6,
  },
  {
    id: "pv-right-inv",
    points: [
      { x: 84.7, y: 5.0 },
      { x: 84.7, y: 14.0 },
      { x: 87.5, y: 16.5 },
      { x: 87.5, y: 24.2 },
    ],
    stage: "dc",
    packetLabel: "bolt",
    durSec: 3.4,
    delaySec: -1.1,
  },
  {
    id: "pv-collector-bus",
    points: [
      { x: 15.3, y: 11.2 },
      { x: 84.7, y: 11.2 },
    ],
    stage: "dc",
    packetLabel: "bolt",
    durSec: 4.5,
    delaySec: -1.8,
  },

  // Etapa 2: Conversión eléctrica AC hasta el Bus / Relé / ESP32 (Rayos cian)
  {
    id: "breaker-to-relay",
    points: [
      { x: 12.5, y: 24.2 },
      { x: 12.5, y: 34.5 },
      { x: 10.4, y: 36.5 },
      { x: 10.4, y: 45.0 },
    ],
    stage: "ac",
    packetLabel: "bolt",
    durSec: 3.4,
    delaySec: -0.8,
  },
  {
    id: "inv-to-bus",
    points: [
      { x: 50.0, y: 23.3 },
      { x: 50.0, y: 44.2 },
    ],
    stage: "ac",
    packetLabel: "bolt",
    durSec: 3.2,
    delaySec: -1.5,
  },
  {
    id: "aux-to-esp32",
    points: [
      { x: 87.5, y: 24.2 },
      { x: 87.5, y: 34.5 },
      { x: 89.6, y: 36.5 },
      { x: 89.6, y: 45.0 },
    ],
    stage: "ac",
    packetLabel: "bolt",
    durSec: 3.4,
    delaySec: -2.2,
  },
  {
    id: "bus-sync-horizontal",
    points: [
      { x: 10.4, y: 45.0 },
      { x: 50.0, y: 44.2 },
      { x: 89.6, y: 45.0 },
    ],
    stage: "ac",
    packetLabel: "bolt",
    durSec: 4.8,
    delaySec: -0.4,
  },

  // Etapa 3: Al cruzar el bus se transforma en 0 y 1 hacia cada primer lenguaje
  {
    id: "bus-to-ts",
    points: [
      { x: 10.4, y: 45.0 },
      { x: 10.4, y: 54.0 },
      { x: 15.3, y: 58.0 },
      { x: 15.3, y: 63.3 },
    ],
    stage: "binary",
    packetLabel: "01",
    durSec: 3.4,
    delaySec: -0.4,
  },
  {
    id: "bus-to-nextjs",
    points: [
      { x: 50.0, y: 44.2 },
      { x: 38.9, y: 54.5 },
      { x: 38.9, y: 63.3 },
    ],
    stage: "binary",
    packetLabel: "10",
    durSec: 3.4,
    delaySec: -1.1,
  },
  {
    id: "bus-to-nestjs",
    points: [
      { x: 50.0, y: 44.2 },
      { x: 61.1, y: 54.5 },
      { x: 61.1, y: 63.3 },
    ],
    stage: "binary",
    packetLabel: "01",
    durSec: 3.4,
    delaySec: -1.9,
  },
  {
    id: "esp32-to-cpp",
    points: [
      { x: 89.6, y: 45.0 },
      { x: 89.6, y: 54.0 },
      { x: 84.7, y: 58.0 },
      { x: 84.7, y: 63.3 },
    ],
    stage: "binary",
    packetLabel: "11",
    durSec: 3.4,
    delaySec: -2.6,
  },

  // Etapa 4: Al pasar por el lenguaje se transforma en código hacia el segundo lenguaje
  {
    id: "ts-to-react",
    points: [
      { x: 15.3, y: 63.3 },
      { x: 15.3, y: 68.2 },
      { x: 23.6, y: 72.2 },
      { x: 23.6, y: 74.2 },
    ],
    stage: "code",
    packetLabel: "< />",
    durSec: 2.8,
    delaySec: -0.5,
  },
  {
    id: "nextjs-to-docker",
    points: [
      { x: 38.9, y: 63.3 },
      { x: 38.9, y: 68.5 },
      { x: 40.3, y: 70.0 },
      { x: 40.3, y: 74.2 },
    ],
    stage: "code",
    packetLabel: "{ }",
    durSec: 2.8,
    delaySec: -1.2,
  },
  {
    id: "nestjs-to-postgres",
    points: [
      { x: 61.1, y: 63.3 },
      { x: 61.1, y: 68.5 },
      { x: 59.7, y: 70.0 },
      { x: 59.7, y: 74.2 },
    ],
    stage: "code",
    packetLabel: "=>",
    durSec: 2.8,
    delaySec: -1.8,
  },
  {
    id: "cpp-to-mqtt",
    points: [
      { x: 84.7, y: 63.3 },
      { x: 84.7, y: 68.2 },
      { x: 76.4, y: 72.2 },
      { x: 76.4, y: 74.2 },
    ],
    stage: "code",
    packetLabel: "fn()",
    durSec: 2.8,
    delaySec: -2.4,
  },

  // Etapa 5: Convergencia dinámica en función del margen inferior (`pb-30 sm:pb-28`)
];

function buildKnowledgeTraces(finalYPercent: number): readonly CircuitTraceSpec[] {
  const outerKneeY = Number(Math.max(82, finalYPercent - 9.5).toFixed(2));
  const innerKneeY1 = Number(Math.max(84, finalYPercent - 7.5).toFixed(2));
  const innerKneeY2 = Number(Math.max(88, finalYPercent - 3.0).toFixed(2));

  return [
    {
      id: "react-to-knowledge",
      points: [
        { x: 23.6, y: 74.2 },
        { x: 23.6, y: outerKneeY },
        { x: 41.0, y: finalYPercent },
        { x: 50.0, y: finalYPercent },
      ],
      stage: "knowledge",
      packetLabel: "{ }",
      durSec: 3.6,
      delaySec: -0.3,
    },
    {
      id: "docker-to-knowledge",
      points: [
        { x: 40.3, y: 74.2 },
        { x: 40.3, y: innerKneeY1 },
        { x: 46.8, y: innerKneeY2 },
        { x: 46.8, y: finalYPercent },
        { x: 50.0, y: finalYPercent },
      ],
      stage: "knowledge",
      packetLabel: "API",
      durSec: 3.6,
      delaySec: -1.1,
    },
    {
      id: "postgres-to-knowledge",
      points: [
        { x: 59.7, y: 74.2 },
        { x: 59.7, y: innerKneeY1 },
        { x: 53.2, y: innerKneeY2 },
        { x: 53.2, y: finalYPercent },
        { x: 50.0, y: finalYPercent },
      ],
      stage: "knowledge",
      packetLabel: "SQL",
      durSec: 3.6,
      delaySec: -1.9,
    },
    {
      id: "mqtt-to-knowledge",
      points: [
        { x: 76.4, y: 74.2 },
        { x: 76.4, y: outerKneeY },
        { x: 59.0, y: finalYPercent },
        { x: 50.0, y: finalYPercent },
      ],
      stage: "knowledge",
      packetLabel: "pub",
      durSec: 3.6,
      delaySec: -2.7,
    },
  ];
}

const ELECTRICAL_STATIONS: readonly ElectricalStationSpec[] = [
  { id: "pv-left", label: "String FV 01", symbol: "pv", xPercent: 15.3, yPercent: 5.0, accent: "yellow" },
  { id: "pv-center", label: "Captación Solar", symbol: "pv", xPercent: 50.0, yPercent: 4.6, accent: "yellow" },
  { id: "pv-right", label: "String FV 02", symbol: "pv", xPercent: 84.7, yPercent: 5.0, accent: "yellow" },
  { id: "dc-breaker", label: "Protección DC", symbol: "breaker", xPercent: 12.5, yPercent: 24.2, accent: "yellow" },
  { id: "inverter-main", label: "Inversor DC/AC", symbol: "inverter", xPercent: 50.0, yPercent: 23.3, accent: "yellow" },
  { id: "inverter-aux", label: "Conversión AC", symbol: "wave", xPercent: 87.5, yPercent: 24.2, accent: "yellow" },
  { id: "relay", label: "Relé · 0/1", symbol: "relay", xPercent: 10.4, yPercent: 45.0, accent: "blue" },
  { id: "bus-signal", label: "Bus · 0/1", symbol: "wave", xPercent: 50.0, yPercent: 44.2, accent: "blue" },
  { id: "esp32", label: "ESP32 · 0/1", symbol: "mcu", xPercent: 89.6, yPercent: 45.0, accent: "blue" },
];

const TECH_ENDPOINTS: readonly TechEndpointSpec[] = [
  { id: "lang-ts", tech: "TypeScript", role: "1/2 · Contratos", xPercent: 15.3, yPercent: 63.3 },
  { id: "lang-react", tech: "React", role: "2/2 · Interfaz", xPercent: 23.6, yPercent: 74.2 },
  { id: "lang-nextjs", tech: "Next.js", role: "1/2 · Web", xPercent: 38.9, yPercent: 63.3 },
  { id: "lang-docker", tech: "Docker", role: "2/2 · Contenedor", xPercent: 40.3, yPercent: 74.2 },
  { id: "lang-nestjs", tech: "NestJS", role: "1/2 · API", xPercent: 61.1, yPercent: 63.3 },
  { id: "lang-postgres", tech: "PostgreSQL", role: "2/2 · Datos", xPercent: 59.7, yPercent: 74.2 },
  { id: "lang-cpp", tech: "C++", role: "1/2 · Firmware", xPercent: 84.7, yPercent: 63.3 },
  { id: "lang-mqtt", tech: "MQTT", role: "2/2 · Broker", xPercent: 76.4, yPercent: 74.2 },
];

function buildPixelPath(points: readonly NormPoint[], width: number, height: number): string {
  return points
    .map((pt, index) => {
      const px = ((pt.x / 100) * width).toFixed(1);
      const py = ((pt.y / 100) * height).toFixed(1);
      return `${index === 0 ? "M" : "L"} ${px} ${py}`;
    })
    .join(" ");
}

function ElectricalSymbol({ kind }: { readonly kind: ElectricalSymbolKind }) {
  switch (kind) {
    case "pv":
      return (
        <svg viewBox="0 0 36 28" className="h-6 w-8" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <rect x="2" y="3" width="32" height="22" rx="2" />
          <line x1="12.5" y1="3" x2="12.5" y2="25" />
          <line x1="23.5" y1="3" x2="23.5" y2="25" />
          <line x1="2" y1="14" x2="34" y2="14" />
        </svg>
      );
    case "breaker":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7}>
          <line x1="16" y1="2" x2="16" y2="10" />
          <line x1="16" y1="10" x2="24" y2="21" strokeLinecap="round" />
          <line x1="16" y1="22" x2="16" y2="30" />
          <circle cx="16" cy="10" r="1.8" fill="currentColor" />
          <circle cx="16" cy="22" r="1.8" fill="currentColor" />
        </svg>
      );
    case "inverter":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <rect x="3" y="3" width="26" height="26" rx="3" />
          <line x1="3" y1="29" x2="29" y2="3" />
          <line x1="7" y1="10" x2="13" y2="10" />
          <line x1="7" y1="13" x2="13" y2="13" strokeDasharray="2 1.5" />
          <path d="M17 21c1.5-2.5 3-2.5 4.5 0s3 2.5 4.5 0" strokeLinecap="round" />
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 36 24" className="h-5 w-8" fill="none" stroke="currentColor" strokeWidth={1.7}>
          <path d="M2 12c3.5-7 7-7 10.5 0s7 7 10.5 0 7-7 10.5 0" strokeLinecap="round" />
        </svg>
      );
    case "relay":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <rect x="5" y="9" width="12" height="14" rx="1.5" />
          <line x1="5" y1="21" x2="17" y2="11" />
          <line x1="17" y1="16" x2="22" y2="16" strokeDasharray="2 2" />
          <line x1="25" y1="5" x2="25" y2="12" />
          <line x1="25" y1="12" x2="29" y2="19" strokeLinecap="round" />
          <line x1="25" y1="20" x2="25" y2="27" />
        </svg>
      );
    case "mcu":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <rect x="8" y="8" width="16" height="16" rx="2" />
          <rect x="12" y="12" width="8" height="8" rx="1" />
          <path d="M12 4v4M16 4v4M20 4v4M12 24v4M16 24v4M20 24v4M4 12h4M4 16h4M4 20h4M24 12h4M24 16h4M24 20h4" />
        </svg>
      );
  }
}

/** Símbolo final de convergencia: núcleo neuronal de conocimiento e inteligencia. */
function IntelligenceCoreSymbol() {
  return (
    <svg viewBox="0 0 56 56" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.6}>
      <circle cx="28" cy="28" r="24" strokeDasharray="4 3" className="opacity-70" />
      <circle cx="28" cy="28" r="14" className="opacity-35" />
      <circle cx="28" cy="28" r="5.5" fill="currentColor" className="text-portfolio-green" />
      <circle cx="28" cy="9" r="2.6" fill="currentColor" />
      <circle cx="44" cy="18" r="2.6" fill="currentColor" />
      <circle cx="44" cy="38" r="2.6" fill="currentColor" />
      <circle cx="28" cy="47" r="2.6" fill="currentColor" />
      <circle cx="12" cy="38" r="2.6" fill="currentColor" />
      <circle cx="12" cy="18" r="2.6" fill="currentColor" />
      <path d="M28 11.6V22.5M41.7 19.3L32.8 25.2M41.7 36.7L32.8 30.8M28 44.4V33.5M14.3 36.7L23.2 30.8M14.3 19.3L23.2 25.2" />
      <path d="M28 9L44 18V38L28 47L12 38V18L28 9Z" className="opacity-55" />
    </svg>
  );
}

interface CircuitSceneProps {
  readonly layerId: string;
  readonly width: number;
  readonly height: number;
  readonly animated: boolean;
}

function CircuitScene({ layerId, width, height, animated }: CircuitSceneProps) {
  const safeHeight = Math.max(400, height);
  const bottomOffsetPx = width < 640 ? 68 : 64;
  const finalYPercent = Number((((safeHeight - bottomOffsetPx) / safeHeight) * 100).toFixed(2));
  const traces = [...CIRCUIT_TRACES, ...buildKnowledgeTraces(finalYPercent)];

  return (
    <>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-full w-full"
      >
        {traces.map((trace) => {
          const style = STAGE_STYLE[trace.stage];
          const pathId = `${layerId}-${trace.id}`;
          const pathD = buildPixelPath(trace.points, width, height);

          return (
            <g key={pathId}>
              <path
                id={pathId}
                d={pathD}
                fill="none"
                stroke={style.wire}
                strokeWidth="1.6"
              />
              {animated ? (
                <g>
                  <animateMotion
                    dur={`${trace.durSec}s`}
                    begin={`${trace.delaySec}s`}
                    repeatCount="indefinite"
                    rotate="0"
                  >
                    <mpath href={`#${pathId}`} />
                  </animateMotion>

                  {trace.packetLabel === "bolt" ? (
                    <g>
                      <circle r="11" fill={style.accent} opacity="0.22" />
                      <path
                        d="M 2 -10 L -6 1 H 0.5 L -2.5 10 L 6 -1 H -0.5 Z"
                        fill={style.accent}
                      />
                    </g>
                  ) : (
                    <g>
                      <rect
                        x="-14"
                        y="-9"
                        width="28"
                        height="18"
                        rx="9"
                        fill="#0c1018"
                        stroke={style.accent}
                        strokeWidth="1.2"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fill={style.accent}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      >
                        {trace.packetLabel}
                      </text>
                    </g>
                  )}
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Estaciones eléctricas y de control */}
      {ELECTRICAL_STATIONS.map((station) => {
        const tone =
          station.accent === "yellow"
            ? "border-portfolio-yellow/65 text-portfolio-yellow shadow-[0_0_18px_rgba(250,204,21,0.22)]"
            : station.accent === "green"
              ? "border-portfolio-green/60 text-portfolio-green shadow-[0_0_18px_rgba(61,214,140,0.18)]"
              : station.accent === "cyan"
                ? "border-cyan-400/55 text-cyan-300 shadow-[0_0_18px_rgba(92,225,230,0.16)]"
                : "border-portfolio-accent/60 text-portfolio-accent shadow-[0_0_18px_rgba(107,159,255,0.18)]";

        return (
          <div
            key={`${layerId}-${station.id}`}
            style={{ left: `${station.xPercent}%`, top: `${station.yPercent}%` }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
          >
            <div className={`rounded-xl border bg-portfolio-bg/95 p-2.5 ${tone}`}>
              <ElectricalSymbol kind={station.symbol} />
            </div>
            <span className="hidden whitespace-nowrap font-mono text-[10px] font-medium tracking-wider text-portfolio-text/80 sm:inline">
              {station.label}
            </span>
          </div>
        );
      })}

      {/* Flujos duales de lenguajes y tecnologías reales de public/tech/ */}
      {TECH_ENDPOINTS.map((endpoint) => {
        const iconPath = getTechIconPath(endpoint.tech);
        if (!iconPath) return null;

        return (
          <div
            key={`${layerId}-${endpoint.id}`}
            style={{ left: `${endpoint.xPercent}%`, top: `${endpoint.yPercent}%` }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-portfolio-accent/60 bg-portfolio-bg/95 px-3 py-1.5 shadow-[0_0_18px_rgba(107,159,255,0.18)]"
          >
            <Image
              src={iconPath}
              alt=""
              width={18}
              height={18}
              className="h-4 w-4 shrink-0 object-contain"
              aria-hidden="true"
            />
            <div className="hidden flex-col leading-none sm:flex">
              <span className="font-mono text-[11px] font-semibold text-portfolio-text">
                {endpoint.tech}
              </span>
              <span className="mt-0.5 font-mono text-[9px] text-portfolio-accent">
                {endpoint.role}
              </span>
            </div>
          </div>
        );
      })}

      {/* Núcleo final de convergencia: Conocimiento e Inteligencia */}
      <div
        style={{ left: "50%", top: `${finalYPercent}%` }}
        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
      >
        <div className="rounded-2xl border border-portfolio-green/60 bg-portfolio-bg/95 p-3.5 text-portfolio-accent shadow-[0_0_32px_rgba(61,214,140,0.28)]">
          <IntelligenceCoreSymbol />
        </div>
        <span className="whitespace-nowrap rounded-full border border-portfolio-green/40 bg-portfolio-bg/90 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-portfolio-green">
          Conocimiento
        </span>
      </div>
    </>
  );
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Circuito esquemático continuo a lo largo de toda la portada (`/`):
 * Rayos de energía solar -> conversión a 0 y 1 en el bus -> código entre pares de lenguajes ->
 * convergencia en conocimiento e inteligencia. Desvinculado del scroll.
 */
export function SolarToSoftwareCircuit() {
  const instanceId = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const highlightRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 1440,
    height: 2400,
  });
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      return;
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const highlight = highlightRef.current;
    if (!container || !highlight || typeof window === "undefined" || reducedMotion) {
      return;
    }

    let rafId = 0;
    let pointerX = -400;
    let pointerY = -400;

    const commitPosition = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      highlight.style.setProperty("--circuit-x", `${pointerX - rect.left}px`);
      highlight.style.setProperty("--circuit-y", `${pointerY - rect.top}px`);
      highlight.style.opacity = "0.55";
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    const handlePointerLeave = () => {
      highlight.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <div className="absolute inset-0 opacity-[0.26]">
        <CircuitScene
          layerId={`${instanceId}-base`}
          width={size.width}
          height={size.height}
          animated={!reducedMotion}
        />
      </div>

      <div
        ref={highlightRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          maskImage:
            "radial-gradient(400px circle at var(--circuit-x, -400px) var(--circuit-y, -400px), black 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(400px circle at var(--circuit-x, -400px) var(--circuit-y, -400px), black 0%, transparent 72%)",
        }}
      >
        <CircuitScene
          layerId={`${instanceId}-glow`}
          width={size.width}
          height={size.height}
          animated={!reducedMotion}
        />
      </div>
    </div>
  );
}
