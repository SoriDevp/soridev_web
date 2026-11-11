/** Lectura calculada en tiempo real para el simulador del ecosistema Agro-IoT (EMA). */
export interface IotSimulationMetrics {
  readonly soilMoisturePercent: number;
  readonly batteryVolts: string;
  readonly batteryPercent: number;
  readonly relayActive: boolean;
  readonly zoneStatusLabel: string;
  readonly queueStateLabel: string;
}

/**
 * Calcula la telemetría y decisión de riego autónomo en el borde (EMA Central ESP32)
 * a partir de la humedad de suelo medida por los nodos RF y la conectividad WAN.
 *
 * @param soilMoisturePercent - Humedad volumétrica del suelo en porcentaje (10 a 90).
 * @param isOnline - Si el enlace MQTT TLS hacia la nube está disponible.
 */
export function calculateIotMetrics(
  soilMoisturePercent: number,
  isOnline: boolean
): IotSimulationMetrics {
  const clampedMoisture = Math.min(90, Math.max(10, soilMoisturePercent));
  const relayActive = clampedMoisture < 42;
  const batteryVolts = 3.98;
  const batteryPercent = Math.round(((batteryVolts - 3.5) / (4.2 - 3.5)) * 100);

  let zoneStatusLabel = "Humedad óptima · Válvula cerrada";
  if (clampedMoisture < 28) {
    zoneStatusLabel = "Estrés hídrico · Riego K1 prioritario";
  } else if (relayActive) {
    zoneStatusLabel = "Bajo umbral (42 %) · Riego K1 activo";
  } else if (clampedMoisture > 75) {
    zoneStatusLabel = "Saturación · Bloqueo preventivo";
  }

  return {
    soilMoisturePercent: clampedMoisture,
    batteryVolts: `${batteryVolts.toFixed(2)} V`,
    batteryPercent,
    relayActive,
    zoneStatusLabel,
    queueStateLabel: isOnline
      ? "MQTT TLS en vivo → Worker / Cloud"
      : "Riego autónomo local + Cola Flash",
  };
}
