# 📘 TypeScript — Estándar de Ingeniería y Guía de Referencia

> **Versión de referencia:** TypeScript 5.x+ (Estado del arte 2026)  
> **Skill asociado:** [`SKILL.md`](../SKILL.md). Guía extensa: no la cargues completa; localiza la sección con `Select-String -Pattern '^## '` y lee solo la necesaria.

---

## 1. 🎯 Descripción y Filosofía

TypeScript es un superconjunto tipado estático de JavaScript que compila a JavaScript limpio. Su objetivo principal en la ingeniería de software moderna no es simplemente "añadir tipos", sino **eliminar clases enteras de errores en tiempo de compilación**, servir como **documentación viva y autoverificable** del código, y permitir refactorizaciones a gran escala con total confianza.

### Principios Fundamentales
* **Tipado Estructural (*Duck Typing*):** La compatibilidad de tipos se basa en la forma y contenido de los datos, no en su nombre o declaración de clase explícita.
* **Inferencia Inteligente:** Escribe tipos explícitos solo cuando aporten claridad o delimiten fronteras de módulos (entradas/salidas de funciones, contratos públicos). Deja que el compilador infiera el resto.
* **Tipado como Contrato de Dominio:** Los tipos deben modelar con precisión las reglas del negocio, haciendo que los estados ilegales sean irrepresentables (*Make illegal states unrepresentable*).
* **Validación en Fronteras (*Parse, don't validate*):** El tipado estático desaparece en runtime. Todo dato que entre del exterior (APIs, formularios, archivos, variables de entorno) debe ser parseado y validado en la frontera del sistema con esquemas en runtime (ej. Zod) antes de ser consumido por el dominio.

### Cuándo Utilizarlo
* En **cualquier proyecto moderno de backend, frontend, librería o CLI**. En 2026, TypeScript es el estándar por defecto de la industria para el desarrollo con JavaScript.

### Cuándo Descartarlo
* Exclusivamente en scripts de usar y tirar de 10 líneas o en prototipos efímeros donde la velocidad de escritura bruta de un único archivo supere el coste del setup.

---

## 2. 📂 Estructura Canónica de Directorios

Estructura recomendada para una librería, paquete compartido o aplicación modular en TypeScript puro:

```text
ts-project/
├── .github/                     # Workflows de CI/CD (lint, type-check, tests)
├── src/                         # Código fuente
│   ├── config/                  # Configuración tipada y variables de entorno parseadas
│   ├── domain/                  # Entidades, tipos puros de negocio y contratos
│   │   ├── models/              # Modelos de dominio inmutables
│   │   └── errors/              # Jerarquía de errores tipados de dominio
│   ├── schemas/                 # Esquemas de validación en runtime (Zod / Valibot)
│   ├── services/                # Lógica de negocio y casos de uso
│   ├── utils/                   # Funciones puras y utilidades reutilizables
│   └── index.ts                 # Punto de entrada / exportaciones públicas
├── tests/                       # Suite de pruebas unitarias y de integración
│   ├── unit/
│   └── integration/
├── .editorconfig                # Consistencia de indentación y saltos de línea
├── .gitignore                   # Exclusiones de Git (node_modules, dist, .env)
├── package.json                 # Metadatos del paquete y dependencias
├── tsconfig.json                # Configuración principal estricta del compilador
├── tsconfig.build.json          # Configuración específica para emisión de build (opcional)
└── vitest.config.ts             # Configuración del ejecutor de tests (Vitest)
```

---

## 3. 📦 Ecosistema y Librerías Esenciales (2026)

| Categoría | Librería Recomendada | Propósito y Justificación Técnica |
| :--- | :--- | :--- |
| **Validación en Runtime** | **Zod** (o **Valibot**) | **Indispensable.** Infiere tipos estáticos automáticamente a partir de esquemas ejecutables (`z.infer<typeof Schema>`). Valida datos externos en la frontera del sistema con cero `any`. Valibot es la alternativa ultraligera modular si el tamaño del bundle es crítico. |
| **Ejecución Directa** | **tsx** | Ejecuta archivos `.ts` en desarrollo de forma instantánea sin paso de compilación previo manual, basado en esbuild. Reemplazo moderno y 10x más rápido que el obsoleto `ts-node`. |
| **Empaquetado / Build** | **tsup** | Empaquetador zero-config basado en esbuild para generar bundles duales (ESM + CJS) y archivos de declaración `.d.ts` a máxima velocidad. |
| **Testing** | **Vitest** | Framework de pruebas unitarias y de integración nativo para TypeScript y ESM. Compatible con la API de Jest pero infinitamente más rápido y sin transformadores lentos. |
| **Linter & Formatter** | **Biome** (o **ESLint** con `@typescript-eslint`) | Herramienta moderna todo-en-uno escrita en Rust que formatea y analiza código TypeScript en milisegundos. |
| **Tipado Avanzado** | **type-fest** | Colección curada de tipos de utilidad esenciales que complementan los nativos de TypeScript (`JsonValue`, `SetOptional`, `Merge`, etc.). |

---

## 4. 🧩 Patrones de Diseño y Snippets Clave

### A. Uniones Discriminadas (*Discriminated Unions*)
Permite modelar estados mutuamente excluyentes asegurando que el compilador obligue a manejar cada caso sin posibilidad de estados imposibles.

```typescript
// Modelado de estados de una petición asíncrona
export type AsyncState<T> =
  | { readonly status: 'idle' }
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'error'; readonly error: Error };

export function renderState<T>(state: AsyncState<T>): string {
  switch (state.status) {
    case 'idle':
      return 'Esperando inicio...';
    case 'loading':
      return 'Cargando datos...';
    case 'success':
      return `Datos recibidos: ${JSON.stringify(state.data)}`;
    case 'error':
      return `Error: ${state.error.message}`;
  }
}
```

---

### B. El Patrón *Result* para Manejo Tipado de Errores (Cero `throw` ciego)
En lugar de lanzar excepciones que escapan al sistema de tipos y obligan a adivinar qué puede fallar, las operaciones devuelven un tipo `Result` explícito.

```typescript
export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export const Ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const Err = <E>(error: E): Result<never, E> => ({ ok: false, error });

// Uso en funciones de dominio:
export function parsePort(input: string): Result<number, string> {
  const port = Number(input);
  if (Number.isNaN(port) || port < 1 || port > 65535) {
    return Err(`Puerto inválido: "${input}". Debe ser un entero entre 1 y 65535.`);
  }
  return Ok(port);
}
```

---

### C. Esquemas en Runtime con Zod y Tipos Derivados
Principio de **fuente única de verdad**: el esquema valida los datos en ejecución y genera automáticamente el tipo estático para el compilador.

```typescript
import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(2),
  role: z.enum(['admin', 'member', 'guest']),
  isActive: z.boolean().default(true),
});

// El tipo estático se infiere directamente del esquema:
export type User = z.infer<typeof UserSchema>;

export function parseUser(rawInput: unknown): User {
  return UserSchema.parse(rawInput); // Lanza ZodError descriptivo si no cumple
}
```

---

### D. El Operador `satisfies` (TypeScript 4.9+)
Permite comprobar que un objeto cumple con un tipo o contrato sin perder la inferencia literal de sus propiedades.

```typescript
type Palette = Record<string, string | [number, number, number]>;

const theme = {
  primary: '#0055ff',
  secondary: [255, 0, 128],
} satisfies Palette;

// Con `satisfies`, TS sabe exactamente que theme.primary es string:
theme.primary.toLowerCase(); // ✅ Válido y tipado

// Y que theme.secondary es una tupla:
theme.secondary.map((c) => c * 2); // ✅ Válido y tipado
```

---

### E. Predicados de Tipo Personalizados (*Type Guards*)
Permiten reducir tipos de forma segura cuando se inspeccionan estructuras desconocidas (`unknown`).

```typescript
export interface AppError {
  code: string;
  message: string;
}

export function isAppError(value: unknown): value is AppError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    typeof (value as Record<string, unknown>).code === 'string' &&
    'message' in value &&
    typeof (value as Record<string, unknown>).message === 'string'
  );
}
```

---

## 5. 🚫 Anti-patrones y Errores Frecuentes

| Anti-patrón | Por qué es dañino | Solución Moderna |
| :--- | :--- | :--- |
| **Uso de `any`** | Desactiva por completo el compilador. El tipo `any` es infeccioso y se propaga, ocultando errores fatales en runtime. | Usar `unknown` y estrechar el tipo mediante validadores Zod o type guards (`is`). |
| **Aserciones ciegas (`as Type`)** | Obliga al compilador a creerte a ciegas (*"confía en mí"*). Si el dato no tiene esa forma en runtime, provocará un crash silencioso. | Validar con esquemas Zod o comprobaciones nativas (`typeof`, `instanceof`). |
| **Operador de no nulidad (`!`)** | Suprime la comprobación de `null` o `undefined`. Conduce directamente a `TypeError: Cannot read properties of undefined`. | Manejar el caso nulo explícitamente o usar Optional Chaining (`?.`) con valores por defecto (`??`). |
| **Enums tradicionales (`enum`)** | Generan código JavaScript adicional complejo en runtime y tienen comportamientos inesperados con números. | Usar objetos literales constantes con `as const` o esquemas Zod (`z.enum`). |
| **`interface` para todo** | Las interfaces permiten *Declaration Merging* accidental (dos interfaces con el mismo nombre se fusionan silenciosamente). | Usar `type` por defecto para modelos de dominio, uniones y primitivos. Usar `interface` solo para contratos de POO extensibles. |

### Ejemplo: Evitar Enums tradicionales con `as const`
```typescript
// ❌ Anti-patrón:
enum Role {
  Admin = 'ADMIN',
  User = 'USER',
}

// ✅ Estándar Moderno:
export const Role = {
  ADMIN: 'ADMIN',
  USER: 'USER',
} as const;

export type Role = (typeof Role)[keyof typeof Role]; // 'ADMIN' | 'USER'
```

---

## 6. 📚 Recursos Oficiales y Referencias

* [Documentación Oficial de TypeScript (Handbook)](https://www.typescriptlang.org/docs/handbook/intro.html)
* [TypeScript Playground Oficial](https://www.typescriptlang.org/play)
* [Zod Documentation](https://zod.dev)
* [Vitest Documentation](https://vitest.dev)
* [Type-Challenges (Ejercicios de tipado)](https://github.com/type-challenges/type-challenges)
* [Total TypeScript (Guías y utilidades de Matt Pocock)](https://www.totaltypescript.com)
