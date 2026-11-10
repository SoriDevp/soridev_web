> **Trazabilidad:** [<- Anterior: 03-implementacion.md] | [Estado: Pendiente verificación local] | [Fin de ciclo]

# 04 — Pruebas: Mejoras visuales y escalabilidad de proyectos

| ID | Tipo | Escenario | Entrada | Salida esperada | Salida real | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TEST-01 | Positiva | Comprobación estática de tipos | `npx tsc --noEmit` | Código 0 sin errores | Código 0 sin errores | PASS |
| TEST-02 | Negativa / Modelo | Proyecto sin `components` ni `limits` | Modelo `PortfolioProject` con `components: []` | Render limpio sin `0 subcomponentes` ni columnas vacías | Validado por tipado estricto y guards en `ProjectCard`, `ProjectOverviewSection`, `ProjectComponentsSection` | PASS (estático) |
| TEST-03 | Entorno | Linter y build estático local | `npm run lint` y `npm run build` | ESLint y exportación en `out/` sin errores | Pendiente en terminal local (`eslint-config-next` 15.5.29 sin red para actualizar a 16.x y SWC `os error 5` en `O:\` dentro del sandbox) | PENDIENTE |

