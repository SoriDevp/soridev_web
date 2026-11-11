"use client";

import { useState } from "react";
import { calculateIotMetrics } from "@/lib/energy-lab";

/**
 * Simulador interactivo exclusivo de la ficha de EMA (`/proyectos/ema`).
 * Permite variar la humedad de suelo y la cobertura WAN para comprobar cómo actúan
 * el nodo RF, el motor de riego local de la central ESP32 y el puente MQTT.
 */
export function EmaLiveSimulator() {
  const [moisture, setMoisture] = useState<number>(34);
  const [isOnline, setIsOnline] = useState<boolean>(true);

  const iotMetrics = calculateIotMetrics(moisture, isOnline);
  const lineAnimationClass = iotMetrics.relayActive
    ? "energy-flow-line-fast"
    : "energy-flow-line";

  return (
    <div
      aria-label="Simulador interactivo de telemetría y riego EMA"
      className="mt-8 rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/60 p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-portfolio-line/70 pb-4">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-portfolio-accent">
            Simulación de comportamiento en borde (Edge-First)
          </h3>
          <p className="mt-1 text-xs text-portfolio-muted sm:text-sm">
            Ajusta la humedad medida por la sonda y corta la red para observar cómo la central ESP32
            mantiene el riego autónomo y encola la telemetría.
          </p>
        </div>
        <span className="rounded-full border border-portfolio-accent/40 bg-portfolio-accent/10 px-3 py-1 font-mono text-xs text-portfolio-accent">
          Umbral cultivo: 42 %
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-5 rounded-xl border border-portfolio-line/80 bg-portfolio-panel/75 p-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="ema-moisture-slider"
                className="text-xs font-semibold uppercase tracking-wide text-portfolio-text"
              >
                Humedad volumétrica del suelo
              </label>
              <span className="font-mono text-sm font-semibold text-portfolio-accent">
                {iotMetrics.soilMoisturePercent} %
              </span>
            </div>
            <input
              id="ema-moisture-slider"
              type="range"
              min={15}
              max={85}
              step={1}
              value={moisture}
              onChange={(event) => setMoisture(Number(event.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-portfolio-line accent-[#6b9fff]"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-portfolio-muted">
              <span>15 % (Seco · Riega)</span>
              <span>42 % (Umbral)</span>
              <span>85 % (Saturado)</span>
            </div>
          </div>

          <div className="border-t border-portfolio-line/70 pt-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-portfolio-text">
                  Enlace WAN / Broker MQTT
                </p>
                <p className="mt-0.5 text-xs text-portfolio-muted">
                  {isOnline
                    ? "Telemetría en vivo hacia EMA Worker"
                    : "Corte de red rural · Cola RAM/Flash"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOnline((prev) => !prev)}
                aria-pressed={!isOnline}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isOnline
                    ? "border-portfolio-green/45 bg-portfolio-green/15 text-portfolio-green"
                    : "border-amber-400/50 bg-amber-400/15 text-amber-300"
                }`}
              >
                {isOnline ? "● MQTT Online" : "⚡ WAN Cortada"}
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-portfolio-line/70 bg-portfolio-panel-soft p-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-portfolio-muted">
              Decisión de la central ESP32
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-portfolio-text">
              {iotMetrics.zoneStatusLabel}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-portfolio-line/80 bg-portfolio-bg/85 p-4 sm:p-5 lg:col-span-8">
          <svg
            viewBox="0 0 760 210"
            role="img"
            aria-label="Circuito interactivo IoT desde sonda de suelo RF hasta central ESP32 y nube MQTT"
            className="h-auto w-full"
          >
            <defs>
              <linearGradient id="emaNodeGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6b9fff" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#141b2b" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            <line x1="185" y1="105" x2="295" y2="105" stroke="#243049" strokeWidth="4" />
            <line
              x1="185"
              y1="105"
              x2="295"
              y2="105"
              stroke="#6b9fff"
              strokeWidth="3"
              className={lineAnimationClass}
            />

            <line x1="465" y1="105" x2="575" y2="105" stroke="#243049" strokeWidth="4" />
            {isOnline ? (
              <line
                x1="465"
                y1="105"
                x2="575"
                y2="105"
                stroke="#3dd68c"
                strokeWidth="3"
                className={lineAnimationClass}
              />
            ) : (
              <line
                x1="465"
                y1="105"
                x2="575"
                y2="105"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="4 6"
              />
            )}

            <g transform="translate(15, 31)">
              <rect
                width="170"
                height="148"
                rx="14"
                fill="url(#emaNodeGlow)"
                stroke="#6b9fff"
                strokeWidth="1.5"
              />
              <text x="18" y="30" fill="#6b9fff" fontSize="11" fontFamily="monospace">
                01 · NODO RF V2
              </text>
              <text x="18" y="54" fill="#eef2ff" fontSize="14" fontWeight="600">
                Sonda + nRF24
              </text>
              <text x="18" y="84" fill="#9aa9c7" fontSize="12" fontFamily="monospace">
                {`Suelo: ${iotMetrics.soilMoisturePercent} %`}
              </text>
              <text x="18" y="106" fill="#9aa9c7" fontSize="12" fontFamily="monospace">
                {`Bat: ${iotMetrics.batteryVolts} (${iotMetrics.batteryPercent}%)`}
              </text>
              <text x="18" y="130" fill="#3dd68c" fontSize="11" fontFamily="monospace">
                Slot TDMA: 10 s
              </text>
            </g>

            <text
              x="240"
              y="91"
              textAnchor="middle"
              fill="#9aa9c7"
              fontSize="10"
              fontFamily="monospace"
            >
              Trama RF 2.4G
            </text>

            <g transform="translate(295, 31)">
              <rect
                width="170"
                height="148"
                rx="14"
                fill="#141b2b"
                stroke={iotMetrics.relayActive ? "#3dd68c" : "#6b9fff"}
                strokeWidth="1.5"
              />
              <text
                x="18"
                y="30"
                fill={iotMetrics.relayActive ? "#3dd68c" : "#6b9fff"}
                fontSize="11"
                fontFamily="monospace"
              >
                02 · CENTRAL ESP32
              </text>
              <text x="18" y="54" fill="#eef2ff" fontSize="14" fontWeight="600">
                Motor Riego Edge
              </text>
              <text x="18" y="84" fill="#9aa9c7" fontSize="12" fontFamily="monospace">
                {`Relé K1: ${iotMetrics.relayActive ? "ABIERTO (ON)" : "CERRADO"}`}
              </text>
              <text x="18" y="106" fill="#9aa9c7" fontSize="12" fontFamily="monospace">
                {isOnline ? "WAN: Conectado" : "WAN: Cola Offline"}
              </text>
              <text
                x="18"
                y="130"
                fill={iotMetrics.relayActive ? "#3dd68c" : "#9aa9c7"}
                fontSize="11"
                fontFamily="monospace"
              >
                {iotMetrics.relayActive ? "💧 Regando zona 1" : "✓ Sin demanda"}
              </text>
            </g>

            <text
              x="520"
              y="91"
              textAnchor="middle"
              fill={isOnline ? "#9aa9c7" : "#f59e0b"}
              fontSize="10"
              fontFamily="monospace"
            >
              {isOnline ? "MQTT TLS" : "Cola Flash"}
            </text>

            <g transform="translate(575, 31)">
              <rect
                width="170"
                height="148"
                rx="14"
                fill="#141b2b"
                stroke={isOnline ? "#3dd68c" : "#243049"}
                strokeWidth="1.5"
              />
              <text x="18" y="30" fill="#3dd68c" fontSize="11" fontFamily="monospace">
                03 · EMA CLOUD
              </text>
              <text x="18" y="54" fill="#eef2ff" fontSize="14" fontWeight="600">
                Worker + PWA
              </text>
              <text x="18" y="84" fill="#9aa9c7" fontSize="12" fontFamily="monospace">
                BD: PocketBase
              </text>
              <text x="18" y="106" fill="#9aa9c7" fontSize="12" fontFamily="monospace">
                {isOnline ? "Estado: En vivo" : "Estado: En espera"}
              </text>
              <text x="18" y="130" fill="#6b9fff" fontSize="11" fontFamily="monospace">
                {iotMetrics.queueStateLabel.split("→")[0]?.trim()}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
